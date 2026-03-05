import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import projects from "../../data/projects.js";
import projectPreview from "../assets/jjj.jpg";
import Gallery from "./Gallery.jsx";
import MyGallery from "./MyGallery.jsx";

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const projectsWithIds = projects.map((project, index) => ({
    ...project,
    projectId: `${project.id}-${index}`,
  }));
  const activeProjectData = projectsWithIds.find(
    (project) => project.projectId === activeProject,
  );

  const toggleProjectDetails = (projectId) => {
    setActiveProject((currentProject) =>
      currentProject === projectId ? null : projectId,
    );
  };

  return (
    <section
      id="#projects"
      className="min-h-screen flex flex-row items-center justify-center px-6 py-20 bg-background"
    >
      <div className="flex flex-col w-full max-w-5xl">
        <div>
          <span className="inline-block brutal-border bg-primary text-primary-foreground px-4 py-2 font-fraunces text-lg font-bold  rounded-[25px]">
            3.
          </span>
          <h1>Projekty</h1>
        </div>

        {/* projects */}
        <div>
          {projectsWithIds.map((project) => {
            return (
              <article
                key={project.projectId}
                className="brutal-card rounded-2xl flex justify-between p-8 my-6 "
              >
                <div className="flex flex-col gap-3 md:pr-14">
                  {/* details */}
                  <h3 className="text-3xl font-bold">{project.title}</h3>
                  <p className="text-lg">{project.shortDescription}</p>
                  {/* tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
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
                    {project.linkPage && (
                      <a
                        href={project.linkPage}
                        target="_blank"
                        rel="noreferrer"
                        className="brutal-btn font-fraunces font-black bg-primary text-primary-foreground px-5 py-2 flex items-center gap-2 "
                      >
                        strona
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleProjectDetails(project.projectId)}
                      className="brutal-btn font-fraunces font-black bg-background px-6 py-1 md:py-3 flex items-center gap-2 cursor-pointer"
                    >
                      czytaj więcej
                    </button>
                  </div>
                </div>
                <div className="hidden md:block max-w-[250px] flex items-center ">
                  <img
                    src={projectPreview}
                    alt="Project preview"
                    className="rounded-lg"
                  />
                </div>
              </article>
            );
          })}
        </div>

        <AnimatePresence>
          {activeProjectData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-0 z-120 bg-black/70 flex items-center justify-center p-6"
              onClick={() => setActiveProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 28, scale: 0.97 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="brutal-card w-full max-w-8xl  overflow-y-auto p-6 space-y-5"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex flex-row">
                  <div>
                    <h4 className="text-xl font-bold">
                      {activeProjectData.title}
                    </h4>
                    <div className="mt-2 space-y-3">
                      {activeProjectData.longDescription
                        .split(/\r?\n/)
                        .filter((paragraph) => paragraph.trim())
                        .map((paragraph, paragraphIndex) => (
                          <p
                            key={`${activeProjectData.projectId}-paragraph-${paragraphIndex}`}
                          >
                            {paragraph}
                          </p>
                        ))}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-2">
                        {activeProjectData.tech.map((tech) => (
                          <span
                            key={`${activeProjectData.projectId}-${tech}`}
                            className="bg-muted text-muted-foreground px-3 py-1 text-xs rounded-[25px]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {activeProjectData.linkPage && (
                        <a
                          href={activeProjectData.linkPage}
                          target="_blank"
                          rel="noreferrer"
                          className="brutal-btn bg-primary text-primary-foreground px-5 py-2 font-bold uppercase text-xs"
                        >
                          strona
                        </a>
                      )}
                      {activeProjectData.linkRepo && (
                        <a
                          href={activeProjectData.linkRepo}
                          target="_blank"
                          rel="noreferrer"
                          className="brutal-btn bg-black text-muted-foreground px-5 py-2 font-bold uppercase text-xs"
                        >
                          repozytorium
                        </a>
                      )}
                      {activeProjectData.linkBehance && (
                        <a
                          href={activeProjectData.linkBehance}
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

                  <div>
                    <MyGallery />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
