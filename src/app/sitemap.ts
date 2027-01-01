import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE_URL = "https://ajb-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, priority: 1 },
    ...projects.map((project) => ({
      url: `${BASE_URL}/projects/${project.slug}`,
      priority: 0.8,
    })),
  ];
}
