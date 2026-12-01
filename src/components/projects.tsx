import type { Project } from "@/lib/schemas";
import type { Dictionary } from "@/i18n/dictionaries/en";

function ProjectEntry({
  project,
  featured,
  organization,
  text,
}: {
  project: Project;
  featured: boolean;
  organization?: string;
  text: Dictionary;
}) {
  const { title, description, stack, repoUrl, demoUrl, year } = project;
  return (
    <article className={featured ? "feature" : "minor"}>
      <header className={featured ? "plate" : undefined}>
        {(organization || year !== undefined) && (
          <small className="project-year">
            {organization && <span>{organization}</span>}
            {year !== undefined && <time dateTime={String(year)}>{year}</time>}
          </small>
        )}
        <h3>
          {repoUrl ? (
            <a className="accent-link" href={repoUrl}>
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
      </header>
      <div className={featured ? "feature-body" : undefined}>
        <p lang="en">{description}</p>
        <small>{stack.join("  /  ")}</small>
        {demoUrl && (
          <a
            className="demo-link"
            href={demoUrl}
            aria-label={text.demoFor + " " + title}
          >
            {text.demo}
          </a>
        )}
      </div>
    </article>
  );
}

export function Projects({
  projects,
  organizations = [],
  text,
}: {
  projects: Project[];
  organizations?: string[];
  text: Dictionary;
}) {
  const lead =
    projects.find((project) => project.title.toLowerCase() === "nexaocp") ??
    projects[0];
  if (!lead)
    return (
      <section id="projects">
        <h2>{text.selectedWork}</h2>
      </section>
    );
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">{text.selectedWork}</h2>
        <small>
          {text.nav.projects} · {String(projects.length).padStart(2, "0")}
        </small>
      </div>
      <div className="spread">
        <ProjectEntry
          project={lead}
          featured
          organization={organizations.find((name) =>
            lead.description.includes(name),
          )}
          text={text}
        />
        <div className="secondary-projects">
          {projects
            .filter((project) => project !== lead)
            .map((project) => (
              <ProjectEntry
                key={project.title + project.sortOrder}
                project={project}
                featured={false}
                text={text}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
