import { useState, useEffect } from "react";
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
import iphone12mockup from "../assets/iphone-12-mockup.png";
import "./phone.css";
import ScrollReveal from "./ui/ScrollReveal.jsx";

const ProjectGallery = ({ images, isMobile }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      } else if (event.key === "ArrowRight") {
        setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length]);

  if (!images?.length) return null;

  return (
    <div className="relative w-full">
      {/* Main image */}
      <div className="overflow-hidden flex items-center justify-center">
        {isMobile ? (
          <div className="phone">
            <img
              src={images[current]}
              alt={`Screenshot ${current + 1}`}
              className="screen max-w-full max-h-full object-contain"
              loading="lazy"
            />
            <img src={iphone12mockup} className="frame" />
          </div>
        ) : (
          <img
            src={images[current]}
            alt={`Screenshot ${current + 1}`}
            className="max-w-full max-h-full object-contain"
            loading="lazy"
          />
        )}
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
          <div className="flex justify-center gap-2 mt-5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-3 h-3 border-3 transition-colors ${i === current ? "bg-primary" : "bg-transparent"}`}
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
            <ScrollReveal>
              <article
                key={project.id}
                className="brutal-card flex justify-between items-center p-8 my-6 cursor-pointers"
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
                        className="brutal-btn font-fraunces font-black md:text-lg bg-primary text-primary-foreground px-5 py-2 flex items-center gap-2"
                      >
                        strona
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="brutal-btn font-fraunces font-black md:text-lg bg-background px-5 py-2 flex items-center gap-2 cursor-pointer"
                    >
                      szczegóły
                    </button>
                  </div>
                </div>

                {/* Cover image */}
                <div className="hidden md:block w-64 h-64 shrink-0 border border-transparent rounded-[20px] overflow-hidden">
                  <img
                    src={data.publicUrl}
                    alt="Project preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-[90vw] sm:max-w-md md:max-w-3xl lg:max-w-6xl max-h-[90vh] overflow-y-auto brutal-card bg-background p-6 md:p-15">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl md:text-4xl font-fraunces font-black">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Details for {selectedProject.title}
                </DialogDescription>

                <p className="text-base md:text-xl font-bold opacity-80">
                  {selectedProject.date}
                </p>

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
                        <h3 key={i} className="text-2xl font-bold">
                          {block.text}
                        </h3>
                      );
                    if (block.type === "paragraph")
                      return (
                        <p key={i} className="pt-3 mb-7 ">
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
                  isMobile={
                    selectedProject.is_mobile === true ||
                    selectedProject.is_mobile === "true"
                  }
                />
              </div>

              {/* Links */}
              <div className="flex flex-wrap justify-center gap-3 md:gap-7 pt-6">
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
                    projekt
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
