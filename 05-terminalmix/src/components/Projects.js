import { projects } from "@/lib/data";
import SectionHeading from "./SectionHeading";


export default function Projects() {
  return (
    <section>
      <SectionHeading id="projects" title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className={`border-3 border-border p-5 bg-bg-secondary brutalist-hover ${
              project.featured ? "shadow-brutal" : "shadow-brutal-sm"
            }`}
          >
            {/* header */}
            <div className="flex items-start justify-between mb-3">
              <span className="text-text-primary font-bold text-sm">
                {project.title}
              </span>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent text-xs hover:bg-accent hover:text-[#0A0A0A] px-1 shrink-0"
                  style={{ transition: "none" }}
                >
                  [source]
                </a>
              )}
            </div>

            {/* description */}
            <p className="text-sm text-text-secondary mb-4">{project.desc}</p>

            {/* tech */}
            <div className="text-xs">
              <span className="text-green">$ tech:</span>{" "}
              <span className="text-text-secondary">
                {project.tech.join("  ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
