import { useState } from "react";
import { useProjects } from "../hooks/useProject.js";
import { supabase } from "../supabaseClient.js";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProjectGallery = ({ images }) => {
  const [current, setCurrent] = useState(0);

  if (!images?.length) return null;

  return (
    <div className="relative w-full">
      {/* Main image */}
      <div
        className="brutal-border overflow-hidden bg-muted flex items-center justify-center"
        style={{ height: "400px" }}
      >
        <img
          src={images[current]}
          alt={`Screenshot ${current + 1}`}
          className="max-w-full max-h-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Navigation */}
      {images.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent((p) => (p === 0 ? images.length - 1 : p - 1))
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 brutal-btn bg-background p-2"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() =>
              setCurrent((p) => (p === images.length - 1 ? 0 : p + 1))
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 brutal-btn bg-background p-2"
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 brutal-border transition-colors ${i === current ? "bg-primary" : "bg-muted"}`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default function Projects() {
  const { projects, loading } = useProjects();
  const [selectedProject, setSelectedProject] = useState(null);

  if (loading) return <p>Loading...</p>;

  const featuredProjects = projects?.filter((proj) => proj.is_featured);

  return (
    <>
      <div>
        {featuredProjects.map((project) => {
          const coverPath = project.cover?.trim().replace(/^"|"$/g, "");
          const { data } = supabase.storage
            .from("projects_data")
            .getPublicUrl(coverPath);

          return (
            <article
              key={project.id}
              className="brutal-card rounded-2xl flex justify-between p-8 my-6 cursor-pointer"
            >
              <div className="flex flex-col gap-3 md:pr-14">
                <h3 className="text-3xl font-bold">{project.title}</h3>
                <p className="text-lg">{project.short_desc}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech?.map((tech) => (
                    <span
                      key={tech}
                      className="bg-muted px-4 py-2 text-sm font-semibold text-white rounded-[25px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* link to working page */}
                <div className="flex gap-4">
                  {project.link_page && (
                    <a
                      href={project.link_page}
                      target="_blank"
                      rel="noreferrer"
                      className="brutal-btn font-fraunces font-black text-sm md:text-lg bg-primary text-primary-foreground px-7 py-1 flex items-center gap-2 "
                    >
                      strona
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="brutal-btn font-fraunces font-black text-sm md:text-lg bg-background px-6 py-1 md:py-3 flex items-center gap-2 cursor-pointer"
                  >
                    czytaj więcej
                  </button>
                </div>
              </div>

              {/* Cover image */}
              <div className="hidden md:block w-[250px] h-[250px] flex-shrink-0 overflow-hidden rounded-2xl">
                <img
                  src={data.publicUrl}
                  alt="Project preview"
                  className="w-full h-full object-cover border-transparent rounded-xl"
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-[90vw] sm:max-w-md md:max-w-3xl lg:max-w-6xl max-h-[90vh] overflow-y-auto brutal-card bg-background p-6">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl md:text-3xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Details for {selectedProject.title}
                </DialogDescription>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedProject.tech?.map((t) => (
                    <span
                      key={t}
                      className="bg-muted text-white px-3 py-1 text-xs rounded-[25px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <div className="pt-3">
                  {selectedProject.long_desc?.map((block, i) => {
                    if (block.type === "heading")
                      return (
                        <h3 key={i} className="text-2xl font-black">
                          {block.text}
                        </h3>
                      );
                    if (block.type === "paragraph")
                      return (
                        <p key={i} className="pt-3 mb-7">
                          {block.text}
                        </p>
                      );
                    return null;
                  })}
                </div>
              </DialogHeader>

              {/* Gallery */}
              <div className="pt-6">
                <ProjectGallery
                  images={selectedProject.gallery?.map((img) => {
                    const { data } = supabase.storage
                      .from("projects_data")
                      .getPublicUrl(img);
                    return data.publicUrl;
                  })}
                />
              </div>

              {/* Links */}
              <div className="flex flex-wrap justify-center gap-3 pt-6">
                {selectedProject.link_page && (
                  <a
                    href={selectedProject.link_page}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn font-fraunces font-black md:text-lg bg-primary text-primary-foreground px-5 py-2 flex items-center gap-2 "
                  >
                    strona
                  </a>
                )}
                {selectedProject.link_repo && (
                  <a
                    href={selectedProject.link_repo}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn font-fraunces font-black md:text-lg bg-black text-background px-5 py-2 flex items-center gap-2"
                  >
                    repozytorium
                  </a>
                )}
                {selectedProject.link_behance && (
                  <a
                    href={selectedProject.link_behance}
                    target="_blank"
                    rel="noreferrer"
                    className="brutal-btn font-fraunces font-black md:text-lg bg-pink-400 text-black px-5 py-2 flex items-center gap-2"
                  >
                    behance
                  </a>
                )}
                {/*
                <button
                  onClick={() => setSelectedProject(null)}
                  className="brutal-btn bg-black text-muted-foreground px-5 py-2 font-bold uppercase text-xs"
                >
                  zamknij
                </button>
                */}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
