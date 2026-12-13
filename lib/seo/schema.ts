import { SITE_CONFIG } from "@/lib/constants";
import type { Project } from "@/types/project";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    jobTitle: SITE_CONFIG.role,
    image: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.url}/usman-sethi-portrait.jpeg`,
      contentUrl: `${SITE_CONFIG.url}/usman-sethi-portrait.jpeg`,
      caption: "Usman Sethi, full stack web developer",
    },
    description: SITE_CONFIG.shortBio,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.education.institution,
    },
    sameAs: [SITE_CONFIG.links.github, SITE_CONFIG.links.linkedin],
    knowsAbout: [
      "Full Stack Development",
      "Web Development",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Web Design",
    ],
  };
}

export const HOME_FAQS = [
  {
    question: "Who is Usman Sethi?",
    answer:
      "Usman Sethi is a full stack web developer and student at the University of Peshawar who builds web applications with the MERN stack and Next.js.",
  },
  {
    question: "What does Usman Sethi do?",
    answer:
      "Usman Sethi designs and builds modern web projects, with a focus on React, Next.js, Node.js, MongoDB, TypeScript, and user-focused interfaces.",
  },
  {
    question: "What technologies does Usman Sethi use?",
    answer:
      "Usman Sethi works with JavaScript, TypeScript, React, Next.js, Node.js, Express, MongoDB, Tailwind CSS, Git, and GitHub.",
  },
] as const;

export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: personSchema(),
    url: SITE_CONFIG.url,
    name: `${SITE_CONFIG.name} | ${SITE_CONFIG.role}`,
    description: SITE_CONFIG.shortBio,
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.shortBio,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/projects?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function webPageSchema(opts: { title: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.title,
    description: opts.description,
    url: `${SITE_CONFIG.url}${opts.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
      url: SITE_CONFIG.url,
    },
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

export function projectSchema(project: Project) {
  const technologies = project.tech ?? project.technologies ?? [];
  const imageUrl =
    typeof project.image === "string"
      ? project.image
      : project.image?.src
        ? project.image.src
        : "";
  const liveUrl = project.live ?? project.liveUrl;
  const githubUrl = project.github ?? project.githubUrl;
  const shortDescription = project.shortDescription ?? project.description;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.seoTitle ?? project.title,
    description: project.seoDescription ?? shortDescription,
    url: `${SITE_CONFIG.url}/projects/${project.slug}`,
    image: imageUrl ? `${SITE_CONFIG.url}${imageUrl}` : undefined,
    ...(liveUrl ? { sameAs: liveUrl } : {}),
    ...(githubUrl ? { codeRepository: githubUrl } : {}),
    keywords: technologies.join(", "),
    technologies,
    category: project.category,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    ...(project.createdAt ? { dateCreated: project.createdAt } : {}),
    ...(project.updatedAt ? { dateModified: project.updatedAt } : {}),
    ...(project.createdAt ? { datePublished: project.createdAt } : {}),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description: SITE_CONFIG.shortBio,
    sameAs: [SITE_CONFIG.links.github, SITE_CONFIG.links.linkedin],
    contact: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      url: `${SITE_CONFIG.url}/contact`,
    },
  };
}
