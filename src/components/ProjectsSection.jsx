import projects from "../data/projects";
import RevealSection from "./RevealSection";

const ProjectColumn = ({ title, items }) => (
  <div className="flex-1 space-y-4">
    <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
    <div className="space-y-4">
      {items.map((project) => (
        <article
          key={project.id}
          className="group flex gap-4 rounded-2xl bg-slate-900/60 p-3 shadow-soft transition hover:-translate-y-1 hover:bg-slate-900/90"
        >
          <div className="h-20 w-28 flex-shrink-0 overflow-hidden rounded-xl">
            <img
              src={project.image}
              alt={project.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-1 flex-col">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-slate-50">
                {project.name}
              </h4>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                  project.status === "Ongoing"
                    ? "bg-amber-500/15 text-amber-300"
                    : "bg-emerald-500/15 text-emerald-300"
                }`}
              >
                {project.status}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-slate-300">
              {project.description}
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
);

const ProjectsSection = () => {
  const ongoing = projects.filter((p) => p.status === "Ongoing");
  const completed = projects.filter((p) => p.status === "Completed");

  return (
    <RevealSection id="projects" className="mt-16 scroll-mt-24">
      <div className="rounded-3xl bg-slate-900/80 p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              Our Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              From concept to completion, we deliver homes that blend design,
              durability, and comfort.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Over {projects.length}+ featured projects
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-6 md:flex-row">
          <ProjectColumn title="Ongoing Projects" items={ongoing} />
          <ProjectColumn title="Completed Projects" items={completed} />
        </div>
      </div>
    </RevealSection>
  );
};
export default ProjectsSection;
