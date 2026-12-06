import { useMemo, useState } from "react";
import {
  projectCategories,
  projectCategoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from "../../data/projects";
import { Button } from "../ui/Button";
import { ProjectVisual } from "../ui/ProjectVisual";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { cn } from "../../lib/utils";

function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];

  return (
    <article className="project-card surface-card">
      <div
        className={cn(
          "project-card__media",
          !image && "project-card__media--illustrative",
        )}
      >
        {image ? (
          <img src={image.src} alt={image.alt} loading="lazy" />
        ) : (
          <ProjectVisual visual={project.visual} />
        )}
      </div>
      <div className="project-card__body">
        {image ? (
          <p className="project-card__visual-caption">{image.caption}</p>
        ) : null}
        <div className="project-card__meta">
          <span className="chip chip--accent">
            {projectCategoryLabels[project.category]}
          </span>
          <span className="chip">{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.technologies.length > 0 ? (
          <ul className="tag-list" aria-label="Technologies and tools">
            {project.technologies.map((technology) => (
              <li key={technology} className="chip">
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="project-card__actions">
          <Button to={`/projects/${project.slug}`} variant="secondary">
            View project details
          </Button>
          {project.externalUrl ? (
            <Button
              href={project.externalUrl}
              target="_blank"
              rel="noreferrer"
              variant="ghost"
            >
              GitHub repository
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

const featuredProjectSlugs = [
  "smart-water-pump-automation-system",
  "engineering-material-selection-platform",
  "solidworks-modelling-practice",
  "robotics-programming-sdk-exploration",
];

export function Projects({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [active, setActive] = useState<ProjectCategory | "all">("all");
  const [activeStatus, setActiveStatus] = useState("all");
  const [activeTechnology, setActiveTechnology] = useState("all");
  const statuses = useMemo(
    () => [...new Set(projects.map((project) => project.status))].sort(),
    [],
  );
  const technologies = useMemo(
    () =>
      [...new Set(projects.flatMap((project) => project.technologies))].sort(),
    [],
  );
  const filtered = useMemo(() => {
    const visibleProjects = featuredOnly
      ? projects.filter((project) =>
          featuredProjectSlugs.includes(project.slug),
        )
      : projects;
    return visibleProjects.filter((project) => {
      const matchesCategory = featuredOnly || active === "all" || project.category === active;
      const matchesStatus = activeStatus === "all" || project.status === activeStatus;
      const matchesTechnology =
        activeTechnology === "all" || project.technologies.includes(activeTechnology);
      return matchesCategory && matchesStatus && matchesTechnology;
    });
  }, [active, activeStatus, activeTechnology, featuredOnly]);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        featuredOnly
          ? "Featured projects and technical explorations."
          : "Projects and technical explorations."
      }
      description="A view of the connected work I’m exploring across software, embedded systems, engineering design, and robotics. Project stages are labelled clearly."
    >
      {!featuredOnly ? (
        <div className="project-filters">
          <div className="project-filters__categories" role="group" aria-label="Filter projects by discipline">
            {projectCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={active === category.id}
                className={cn(
                  "filter-btn",
                  active === category.id && "filter-btn--active",
                )}
                onClick={() => setActive(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
          <label className="project-filter-label">
            Status
            <select
              className="project-filter-select"
              value={activeStatus}
              onChange={(event) => setActiveStatus(event.target.value)}
            >
              <option value="all">All statuses</option>
              {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
          </label>
          <label className="project-filter-label">
            Technology
            <select
              className="project-filter-select"
              value={activeTechnology}
              onChange={(event) => setActiveTechnology(event.target.value)}
            >
              <option value="all">All technologies</option>
              {technologies.map((technology) => <option key={technology} value={technology}>{technology}</option>)}
            </select>
          </label>
        </div>
      ) : null}

      <div className="grid-2 project-grid" aria-live="polite">
        {filtered.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.04}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
      {featuredOnly ? (
        <div className="projects__more">
          <Button to="/projects" variant="secondary">
            See more projects
          </Button>
        </div>
      ) : null}
    </Section>
  );
}
