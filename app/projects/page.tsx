import type { Metadata } from "next";

import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProjects } from "@/data/projects";
import { buildMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

const PAGE = {
  title: "Projects",
  description:
    "A portfolio of projects built by Usman Sethi, including web applications, AI experiences, full-stack platforms, and e-commerce products.",
  path: "/projects",
};

export const metadata: Metadata = buildMetadata(PAGE);

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <JsonLd data={webPageSchema(PAGE)} />
      <section className="content-grid py-16 md:py-24">
        <h1 className="text-h1 font-display text-ink">Projects</h1>
        <p className="mt-3 max-w-[68ch] text-body-lg text-muted">
          This page contains projects built by Usman Sethi, including web applications, AI projects,
          full-stack platforms, and e-commerce experiences designed to solve real product and user
          experience challenges.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}
