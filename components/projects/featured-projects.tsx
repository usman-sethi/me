
import Link from "next/link";

import { ProjectCard } from "@/components/projects/project-card";
import { getAllProjects, getFeaturedProjects } from "@/data/projects";

export function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();
  const remainingProjects = getAllProjects().filter(
    (project) => !featuredProjects.some((featuredProject) => featuredProject.slug === project.slug),
  );

  if (featuredProjects.length === 0 && remainingProjects.length === 0) {
    return null;
  }

  const displayFeatured = featuredProjects.slice(0, 1);
  const displayProjects = remainingProjects.slice(0, 3);

  return (
    <section id="selected-work" className="content-grid py-16 md:py-24" aria-labelledby="work-heading">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-wider text-muted">Selected Work</p>
          <h2 id="work-heading" className="text-h2 font-display text-ink">
            Projects I&apos;ve built
          </h2>
        </div>

        <Link
          href="/projects"
          className="hidden text-sm text-muted transition-colors duration-150 hover:text-ink md:inline-block"
          aria-label="View all projects by Usman Sethi"
        >
          All projects →
        </Link>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        {displayFeatured.map((project) => (
          <ProjectCard key={project.slug} project={project} variant="featured" />
        ))}

        {displayProjects.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        )}
      </div>

      <Link
        href="/projects"
        className="mt-8 inline-block text-sm text-muted transition-colors duration-150 hover:text-ink md:hidden"
        aria-label="View all projects by Usman Sethi"
      >
        View all projects →
      </Link>
    </section>
  );
}
