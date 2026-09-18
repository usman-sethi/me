import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { getAllProjects, getProjectBySlug } from "@/data/projects";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, projectSchema } from "@/lib/seo/schema";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return buildMetadata({
    title: `${project.title} — Usman Sethi`,
    description: project.description,
    path: `/projects/${project.slug}`,
    imagePath: `/projects/${project.slug}/opengraph-image`,
    keywords: project.tech,
    author: "Usman Sethi",
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <JsonLd data={projectSchema(project)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <article className="content-grid py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/projects" className="transition-colors hover:text-ink">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {project.title}
            </li>
          </ol>
        </nav>

        <header className="mt-6 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{project.category}</p>
          <h1 className="mt-2 text-h1 font-display text-ink">{project.title}</h1>
          <p className="mt-4 text-body-lg text-muted">{project.description}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="rounded-full border border-border px-2.5 py-1">{project.year}</span>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-border px-2.5 py-1 text-ink transition-colors hover:border-primary"
              >
                View live project
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-border px-2.5 py-1 text-ink transition-colors hover:border-primary"
              >
                View GitHub
              </a>
            )}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={`${project.slug}-${tech}`} className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted">
                {tech}
              </li>
            ))}
          </ul>
        </header>

        <div className="relative mt-10 overflow-hidden rounded-lg border border-border bg-surface">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(min-width: 1200px) 1152px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.7fr_1fr]">
          <div>
            <h2 className="text-h2 font-display text-ink">About the project</h2>
            <p className="mt-4 max-w-[68ch] text-body text-ink">
              {project.longDescription ?? project.description}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="text-h3 font-display text-ink">Project details</h2>
            <dl className="mt-4 space-y-3 text-sm text-muted">
              <div>
                <dt className="font-medium text-ink">Category</dt>
                <dd>{project.category}</dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Year</dt>
                <dd>{project.year}</dd>
              </div>
              {project.live && (
                <div>
                  <dt className="font-medium text-ink">Live</dt>
                  <dd>
                    <a href={project.live} target="_blank" rel="noreferrer noopener" className="text-primary hover:underline">
                      Visit live project
                    </a>
                  </dd>
                </div>
              )}
              {project.github && (
                <div>
                  <dt className="font-medium text-ink">GitHub</dt>
                  <dd>
                    <a href={project.github} target="_blank" rel="noreferrer noopener" className="text-primary hover:underline">
                      View repository
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-h2 font-display text-ink">Key features</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-body text-ink">
              {project.features.map((feature) => (
                <li key={`${project.slug}-feature-${feature}`}>{feature}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-h2 font-display text-ink">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={`${project.slug}-tech-${tech}`} className="rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-12">
          <Link href="/projects" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm text-ink transition-colors hover:border-primary hover:text-primary">
            ← Back to all projects
          </Link>
        </div>
      </article>
    </>
  );
}
