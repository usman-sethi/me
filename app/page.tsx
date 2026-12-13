import type { Metadata } from "next";

import { AboutPreview } from "@/components/about/about-preview";
import { JourneyTimeline } from "@/components/about/journey-timeline";
import { ContactCta } from "@/components/contact/contact-cta";
import { Hero } from "@/components/hero/hero";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { JsonLd } from "@/components/seo/json-ld";
import { SkillsGrid } from "@/components/skills/skills-grid";
import { SITE_CONFIG } from "@/lib/constants";
import { faqPageSchema, HOME_FAQS, profilePageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Full Stack Web Developer`,
  description:
    "Usman Sethi is a full stack web developer and student at the University of Peshawar, building modern MERN and Next.js projects.",
  keywords: [
    "Usman Sethi",
    "Usman Sethi portfolio",
    "Usman Sethi developer",
    "Full Stack Developer",
    "Next.js developer",
    "React developer",
    "MERN stack developer",
    "Peshawar developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE_CONFIG.name} | Full Stack Web Developer`,
    description:
      "Portfolio of Usman Sethi — full stack web developer building with Next.js, React, Node.js, and MongoDB.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/usman-sethi-portrait.jpeg",
        width: 1125,
        height: 967,
        alt: "Usman Sethi, full stack web developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Full Stack Web Developer`,
    description:
      "Portfolio of Usman Sethi — full stack web developer building with Next.js, React, Node.js, and MongoDB.",
    creator: "@usmansethi",
    images: ["/usman-sethi-portrait.jpeg"],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePageSchema()} />
      <JsonLd data={faqPageSchema()} />
      <Hero />
      <AboutPreview />
      <SkillsGrid />
      <FeaturedProjects />
      <JourneyTimeline />
      <section className="content-grid py-16 md:py-24" aria-labelledby="quick-answers-heading">
        <div className="max-w-3xl">
          <p className="text-small font-medium uppercase tracking-[0.16em] text-muted">
            Quick answers
          </p>
          <h2 id="quick-answers-heading" className="mt-3 text-h2 font-display text-ink">
            About Usman Sethi
          </h2>
          <dl className="mt-8 grid gap-5">
            {HOME_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-border bg-surface p-5">
                <dt className="text-lg font-medium text-ink">{faq.question}</dt>
                <dd className="mt-2 text-muted">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
