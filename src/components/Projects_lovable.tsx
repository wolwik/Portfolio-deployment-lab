import { useState } from "react";
import { ExternalLink, Github, Eye, X, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import ecommerce1 from "@/assets/projects/ecommerce-1.jpg";
import ecommerce2 from "@/assets/projects/ecommerce-2.jpg";
import ecommerce3v from "@/assets/projects/ecommerce-3-vertical.jpg";
import dashboard1 from "@/assets/projects/dashboard-1.jpg";
import dashboard2 from "@/assets/projects/dashboard-2.jpg";
import dashboard3v from "@/assets/projects/dashboard-3-vertical.jpg";
import portfolio1 from "@/assets/projects/portfolio-1.jpg";
import portfolio2 from "@/assets/projects/portfolio-2.jpg";
import portfolio3v from "@/assets/projects/portfolio-3-vertical.jpg";

interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  designUrl?: string;
  images: string[];
  featured?: boolean;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with cart functionality, payment processing, and inventory management.",
    longDescription:
      "This e-commerce platform was built from the ground up to handle thousands of products and concurrent users. The architecture follows a microservices pattern with a React frontend consuming a REST API. Key features include real-time inventory tracking, Stripe payment integration, order management dashboard, and a fully responsive design optimized for mobile shopping. The admin panel provides comprehensive analytics on sales trends, customer behavior, and inventory levels. Performance was a top priority — the app achieves sub-second load times through code splitting, image optimization, and edge caching. The search functionality uses Elasticsearch for lightning-fast product discovery with filters and faceted navigation.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    designUrl: "#",
    images: [ecommerce1, ecommerce2, ecommerce3v],
    featured: true,
  },
  {
    title: "Dashboard Analytics",
    description:
      "Real-time analytics dashboard for tracking business metrics and KPIs.",
    longDescription:
      "A comprehensive analytics dashboard designed for data-driven decision making. The application processes and visualizes large datasets in real-time using WebSocket connections for live data streaming. Built with D3.js for custom, interactive data visualizations including heatmaps, treemaps, and geospatial charts. The dashboard supports customizable widgets that users can drag, resize, and configure to build their ideal workspace. Data sources include REST APIs, CSV uploads, and direct database connections. The export functionality generates PDF reports and scheduled email digests. Role-based access control ensures teams only see the data relevant to their department. The responsive design adapts gracefully from large monitoring displays to tablet screens.",
    tech: ["Next.js", "D3.js", "Tailwind CSS", "REST API"],
    liveUrl: "#",
    githubUrl: "#",
    designUrl: "#",
    images: [dashboard1, dashboard2, dashboard3v],
    featured: true,
  },
  {
    title: "Portfolio Generator",
    description:
      "A tool that helps developers create stunning portfolio websites with zero configuration.",
    longDescription:
      "Portfolio Generator empowers developers to showcase their work without spending days building a custom site. Users write their content in Markdown, choose from a curated set of themes, and deploy with a single command. The tool supports custom domains, SEO optimization out of the box, dark mode, and integrates with GitHub to automatically pull project data. Each theme is built with accessibility in mind, scoring 100 on Lighthouse audits. The template engine supports dynamic content blocks, custom CSS overrides, and plugin extensions for features like blog posts, testimonials, and contact forms. The CLI tool handles the entire build pipeline including asset optimization, sitemap generation, and deployment to popular hosting platforms.",
    tech: ["React", "Vite", "Markdown", "CSS Modules"],
    liveUrl: "#",
    githubUrl: "#",
    images: [portfolio1, portfolio2, portfolio3v],
    featured: true,
  },
];

const ProjectGallery = ({ images }: { images: string[] }) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className="relative w-full">
      {/* Main image — fixed height container, image centered inside */}
      <div className="brutal-border overflow-hidden bg-muted flex items-center justify-center" style={{ height: "400px" }}>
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
            onClick={() => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 brutal-btn bg-background p-2"
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1))}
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
                className={`w-3 h-3 brutal-border transition-colors ${
                  i === current ? "bg-primary" : "bg-muted"
                }`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-12">
          <span className="inline-block bg-primary text-primary-foreground px-4 py-2 font-mono text-sm brutal-border mb-4">
            02
          </span>
          <h2 className="text-4xl md:text-6xl font-bold">FEATURED WORK</h2>
        </div>

        {/* Projects grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="brutal-card p-8 transition-all duration-200 group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Project number */}
                <div className="flex-shrink-0">
                  <span className="text-6xl md:text-8xl font-bold text-primary opacity-50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Project details */}
                <div className="flex-grow">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-muted px-3 py-1 font-mono text-xs font-bold uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View details hint */}
                  <span className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground group-hover:text-primary transition-colors uppercase">
                    <Eye size={16} />
                    View details
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto brutal-border bg-background p-0 gap-0">
          {selectedProject && (
            <>
              {/* ── HEADER ── */}
              <DialogHeader className="p-6 pb-0">
                <DialogTitle className="text-2xl md:text-3xl font-bold">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Details for {selectedProject.title}
                </DialogDescription>
                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-primary text-primary-foreground px-3 py-1 font-mono text-xs font-bold uppercase brutal-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </DialogHeader>

              {/* ── GALLERY ── */}
              <div className="px-6 pt-6">
                <ProjectGallery images={selectedProject.images} />
              </div>

              {/* ── DESCRIPTION ── */}
              <div className="px-6 pt-6">
                <h4 className="font-bold text-lg mb-3 uppercase font-mono">
                  About the project
                </h4>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {selectedProject.longDescription}
                </p>
              </div>

              {/* ── ACTION BUTTONS ── */}
              <div className="p-6 flex flex-wrap gap-3">
                {selectedProject.designUrl && (
                  <a
                    href={selectedProject.designUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn bg-primary text-primary-foreground px-6 py-3 flex items-center gap-2 font-bold uppercase text-sm"
                  >
                    <Eye size={16} />
                    Visual Design
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn bg-secondary text-secondary-foreground px-6 py-3 flex items-center gap-2 font-bold uppercase text-sm"
                  >
                    <ExternalLink size={16} />
                    Live Website
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-btn bg-muted text-foreground px-6 py-3 flex items-center gap-2 font-bold uppercase text-sm"
                  >
                    <Github size={16} />
                    Source Code
                  </a>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
