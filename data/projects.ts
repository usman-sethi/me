export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  imageAlt: string;
  tech: string[];
  features: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  category: string;
  year: string;
};

const projects: Project[] = [
  {
    slug: "thescents",
    title: "TheScents",
    description: "A freelance fragrance storefront and SEO-focused brand experience designed to turn organic traffic into conversions.",
    longDescription:
      "TheScents is a freelance project built with a strong focus on brand presentation, search discoverability, and conversion-driven shopping flow. The experience combines luxury product storytelling, clean merchandising, and SEO structure to make the brand feel premium while remaining easy to find and explore online.",
    image: "/projects/thescents.png",
    imageAlt: "TheScents fragrance storefront and SEO-focused brand landing page built by Usman Sethi",
    tech: ["Next.js", "TypeScript", "SEO", "Tailwind CSS", "Vercel"],
    features: [
      "SEO-focused landing pages",
      "Luxury fragrance branding",
      "Product-first storefront UX",
      "Responsive conversion flow",
      "Structured metadata and discoverability",
    ],
    live: "https://thescents.vercel.app",
    category: "Freelance",
    year: "2025",
    featured: true,
  },
  {
    slug: "glass-cloud",
    title: "Glass Cloud",
    description: "A secure cloud storage platform for uploading, managing, and organizing photos, videos, and files.",
    longDescription:
      "Glass Cloud is a modern cloud storage platform built around practical file management and clear account flows. It focuses on secure uploads, responsive media organization, and a streamlined dashboard experience for users who need dependable document and media storage.",
    image: "/projects/glasscloud.png",
    imageAlt: "Glass Cloud secure cloud storage dashboard built by Usman Sethi",
    tech: ["React", "Firebase", "Tailwind CSS", "Node.js"],
    features: [
      "Secure file uploads",
      "Media organization",
      "User authentication",
      "Responsive dashboard",
      "Cloud storage workflow",
    ],
    live: "https://glasscloud.vercel.app",
    category: "Full Stack",
    year: "2026",
    featured: true,
  },
  {
    slug: "paradox-chatbot",
    title: "Paradox Chatbot",
    description: "An AI-powered chatbot platform designed for natural conversations and interactive AI experiences.",
    longDescription:
      "Paradox Chatbot is an AI-powered conversational experience built with a clear emphasis on usability and conversational flow. The interface supports messaging, intelligent responses, and responsive interactions for users exploring AI-driven communication.",
    image: "/projects/paradoxchatbot.png",
    imageAlt: "Paradox Chatbot AI application built by Usman Sethi",
    tech: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS"],
    features: [
      "AI conversation interface",
      "Interactive chat UX",
      "API integration",
      "Responsive layout",
      "Message-first design",
    ],
    live: "https://paradox-chatbot.vercel.app/",
    category: "AI",
    year: "2026",
  },
  {
    slug: "para-starkchat",
    title: "Para-StarkChat",
    description: "A real-time chat platform with authentication, profile management, and online user presence.",
    longDescription:
      "Para-StarkChat is a real-time communication platform designed for quick, social messaging experiences. It combines authentication, profile customization, and online presence to create a complete chat experience with a modern and responsive interface.",
    image: "/projects/paradoxsong.png",
    imageAlt: "Para-StarkChat real-time messaging application built by Usman Sethi",
    tech: ["TypeScript", "Node.js", "Express.js", "Socket.IO", "React", "MongoDB"],
    features: [
      "Real-time messaging",
      "User authentication",
      "Profile customization",
      "Online user status",
      "Responsive chat interface",
    ],
    live: "https://para-starkchat.vercel.app/",
    category: "Full Stack",
    year: "2026",
  },
  {
    slug: "luna-cafe",
    title: "Luna Café",
    description: "A modern café website featuring a menu, coffee collection, reservations, and smooth visual interactions.",
    longDescription:
      "Luna Café is a hospitality-focused website built around inviting browsing and a strong visual identity. The project pairs elegant product storytelling with menu discovery and reservation flows to deliver a polished café experience.",
    image: "/projects/lunacafe.png",
    imageAlt: "Luna Café modern restaurant website built by Usman Sethi",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    features: [
      "Interactive menu",
      "Reservation flow",
      "Responsive dining UX",
      "Smooth motion design",
      "Modern hospitality branding",
    ],
    live: "https://luna-cafe-five.vercel.app",
    category: "Web Development",
    year: "2026",
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
