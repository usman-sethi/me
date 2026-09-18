export type ProjectCategory = string;

export interface ProjectImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  publicId?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  shortDescription?: string;
  longDescription?: string;
  image: string | ProjectImage;
  imageAlt?: string;
  tech?: string[];
  technologies?: string[];
  features?: string[];
  github?: string;
  githubUrl?: string;
  live?: string;
  liveUrl?: string;
  featured?: boolean;
  category: string;
  year?: string;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
  published?: boolean;
}
