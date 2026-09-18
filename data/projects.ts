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
    slug: "glass-cloud",
    title: "Glass Cloud",
    description: "A secure cloud storage platform for uploading, managing, and organizing photos, videos, and files.",
    longDescription:
      "Glass Cloud is a modern cloud storage platform built around practical file management and clear account flows. It focuses on secure uploads, responsive media organization, and a streamlined dashboard experience for users who need dependable document and media storage.",
    image: "/projects/placeholder-one.svg",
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
    image: "/projects/placeholder-two.svg",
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
    featured: true,
  },
  {
    slug: "para-starkchat",
    title: "Para-StarkChat",
    description: "A real-time chat platform with authentication, profile management, and online user presence.",
    longDescription:
      "Para-StarkChat is a real-time communication platform designed for quick, social messaging experiences. It combines authentication, profile customization, and online presence to create a complete chat experience with a modern and responsive interface.",
    image: "/projects/placeholder-one.svg",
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
    featured: true,
  },
  {
    slug: "paradox-musico",
    title: "Paradox Musico",
    description: "A modern music streaming platform for discovering, uploading, and listening to songs.",
    longDescription:
      "Paradox Musico is a media-focused platform for browsing, uploading, and playing music. The project prioritizes a polished player experience and responsive layouts for discovering audio content in a clean, modern interface.",
    image: "/projects/placeholder-two.svg",
    imageAlt: "Paradox Musico music streaming platform built by Usman Sethi",
    tech: ["React", "Express.js", "MongoDB", "Redux"],
    features: [
      "Music uploads",
      "Audio playback",
      "Playlist experience",
      "Responsive music UI",
      "Content discovery",
    ],
    live: "https://paradox-songs.vercel.app/",
    category: "Full Stack",
    year: "2026",
  },
  {
    slug: "jahan-scents",
    title: "Jahan Scents",
    description: "A luxury perfume e-commerce website for browsing fragrance collections and shopping online.",
    longDescription:
      "Jahan Scents is a premium fragrance storefront designed with a refined product-first experience. It emphasizes product discovery, curated collections, and polished layouts that create a sense of luxury and ease across devices.",
    image: "/projects/placeholder-one.svg",
    imageAlt: "Jahan Scents luxury perfume e-commerce website built by Usman Sethi",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Vercel"],
    features: [
      "Luxury product browsing",
      "Collection-based shopping",
      "Responsive storefront UI",
      "E-commerce experience",
      "Fast product discovery",
    ],
    live: "https://jahan-scents.vercel.app/",
    category: "E-Commerce",
    year: "2026",
  },
  {
    slug: "amr-fragrances",
    title: "AMR Fragrances",
    description: "A full-stack luxury perfume e-commerce platform with product management and shopping flows.",
    longDescription:
      "AMR Fragrances is a full-stack commerce experience designed for premium fragrance brands. It combines a polished storefront with product management features and a responsive administrative layer for handling listings and content.",
    image: "/projects/placeholder-two.svg",
    imageAlt: "AMR Fragrances luxury perfume e-commerce website built by Usman Sethi",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    features: [
      "Luxury dark theme",
      "Admin product management",
      "Category-driven browsing",
      "Shopping experience",
      "Responsive storefront",
    ],
    live: "https://amr-frangrances.vercel.app/",
    category: "E-Commerce",
    year: "2026",
  },
  {
    slug: "luna-cafe",
    title: "Luna Café",
    description: "A modern café website featuring a menu, coffee collection, reservations, and smooth visual interactions.",
    longDescription:
      "Luna Café is a hospitality-focused website built around inviting browsing and a strong visual identity. The project pairs elegant product storytelling with menu discovery and reservation flows to deliver a polished café experience.",
    image: "/projects/placeholder-one.svg",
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
