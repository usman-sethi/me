import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "default";
}

export function ProjectCard({ project, variant = "default" }: ProjectCardProps) {
  const image = (
    <div className={variant === "featured" ? "relative aspect-[16/10] md:aspect-auto" : "relative aspect-[16/10]"}>
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes={
          variant === "featured"
            ? "(min-width: 768px) 50vw, 100vw"
            : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        }
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );

  const techPills = (
    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
      {project.tech.slice(0, variant === "featured" ? 6 : 3).map((tech) => (
        <li
          key={`${project.slug}-${tech}`}
          className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-muted sm:text-xs"
        >
          {tech}
        </li>
      ))}
    </ul>
  );

  if (variant === "featured") {
    return (
      <article className="group overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
        <Link href={`/projects/${project.slug}`} className="grid gap-6 md:grid-cols-2" aria-label={`View ${project.title} project`}>
          {image}
          <div className="flex flex-col justify-center p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{project.category}</p>
            <h3 className="mt-2 text-2xl font-semibold text-ink md:text-3xl">{project.title}</h3>
            <p className="mt-3 max-w-[55ch] text-base text-muted">{project.description}</p>
            {techPills}
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface shadow-sm">
      <Link href={`/projects/${project.slug}`} aria-label={`View ${project.title} project`} className="flex h-full flex-col">
        {image}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.12em] text-muted">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold text-ink">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>
          {techPills}
        </div>
      </Link>
    </article>
  );
}
