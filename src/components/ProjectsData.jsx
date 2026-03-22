import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useProjects } from "../hooks/useProject.js";
import { supabase } from "../supabaseClient.js";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function ProjectsData() {
  const { projects, loading } = useProjects();
  const [activeProject, setActiveProject] = useState(null);

  const featuredProjects = projects?.filter((proj) => proj.is_featured); //must be true

  const activeProjectModal = projects?.find(
    (proj) => proj.id === activeProject,
  );

  if (loading) return <p>Loading...</p>;

  const toggleProjectDetails = (projectId) => {
    setActiveProject((currentProject) =>
      currentProject === projectId ? null : projectId,
    );
  };

  {
    /* only active project (disabling via supabase)*/
  }

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <div>
        {featuredProjects.map((project) => {
          const { data } = supabase.storage
            .from("projects_data")
            .getPublicUrl(project.cover);

          return (
            <article
              key={project.id}
              className="brutal-card rounded-2xl flex justify-between p-8 my-6"
            >
              <div className="flex flex-col gap-3 md:pr-14">
                <h3 className="text-3xl font-bold">{project.title}</h3>
                <p className="text-lg">{project.short_desc}</p>
                {/* tech stack */}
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
                      className="brutal-btn font-fraunces font-black bg-primary text-primary-foreground px-5 py-2 flex items-center gap-2 "
                    >
                      strona
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleProjectDetails(project.id)}
                    className="brutal-btn font-fraunces font-black bg-background px-6 py-1 md:py-3 flex items-center gap-2 cursor-pointer"
                  >
                    czytaj więcej
                  </button>
                </div>
              </div>
              <div className="hidden md:block max-w-[250px] flex items-center ">
                <img
                  src={data.publicUrl}
                  alt="Project preview"
                  className="rounded-lg"
                />
              </div>
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {/* desktop */}
        {activeProjectModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 flex items-center justify-center z-120 bg-black/70 p-6"
            onClick={() => setActiveProject(null)}
          >
            {/* mobile */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="brutal-card w-full max-w-6xl overflow-y-auto p-6 space-y-5"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex flex-row">
                <div className="max-h-[90vh] overflow-y-auto">
                  <h4 className="text-xl font-bold">
                    {activeProjectModal.title}
                  </h4>

                  {/* long_desc render (from JSONB) */}

                  <div className="mt-2 space-y-3">
                    {activeProjectModal?.long_desc?.map((block, i) => {
                      if (block.type === "heading")
                        return <h3 key={i}>{block.text}</h3>;
                      if (block.type === "paragraph")
                        return <p key={i}>{block.text}</p>;
                      return null;
                    })}
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {activeProjectModal?.tech?.map((tech) => (
                        <span
                          key={`${activeProjectModal?.id}-${tech}`}
                          className="bg-muted text-muted-foreground px-3 py-1 text-xs rounded-[25px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {activeProjectModal.link_page && (
                      <a
                        href={activeProjectModal.link_page}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn bg-primary text-primary-foreground px-5 py-2 font-bold uppercase text-xs"
                      >
                        strona
                      </a>
                    )}
                    {activeProjectModal.link_repo && (
                      <a
                        href={activeProjectModal.link_repo}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn bg-black text-muted-foreground px-5 py-2 font-bold uppercase text-xs"
                      >
                        repozytorium
                      </a>
                    )}
                    {activeProjectModal.link_behance && (
                      <a
                        href={activeProjectModal.link_behance}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn bg-black text-muted-foreground px-5 py-2 font-bold uppercase text-xs"
                      >
                        behance
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="brutal-btn bg-black text-muted-foreground px-5 py-2 font-bold uppercase text-xs cursor-pointer"
                    >
                      zamknij
                    </button>
                  </div>
                </div>

                {/* CAROUSEL */}
                <Carousel className="w-full max-w-md ">
                  <CarouselContent>
                    {activeProjectModal?.gallery?.map((img, index) => {
                      const { data } = supabase.storage
                        .from("projects_data")
                        .getPublicUrl(img);
                      return (
                        <CarouselItem key={index}>
                          <img
                            src={data.publicUrl}
                            alt={`Project image ${index}`}
                            className="rounded-lg w-full h-full object-contain"
                          />
                        </CarouselItem>
                      );
                    })}
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
