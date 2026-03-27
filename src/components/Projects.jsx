import { useState } from "react";
import Number from "./ui/Number";
import ProjectsData from "./ProjectsData.jsx";

export default function Projects() {
  return (
    <section
      id="#projects"
      className="min-h-screen flex flex-row items-center justify-center px-6 bg-background"
    >
      <div className="flex flex-col w-full max-w-5xl">
        <Number articleIndex={"3."} />
        <h1 className="text-4xl font-black">Projekty</h1>
        <ProjectsData />
      </div>
    </section>
  );
}
