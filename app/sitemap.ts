import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getAreas, getProjects, getServices } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fortran.example";
  const [services, projects, areas] = await Promise.all([getServices(), getProjects(), getAreas()]);
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteUrl}/projects`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/faqs`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${siteUrl}/quote`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
  return [
    ...staticRoutes,
    ...services.map((service) => ({ url: `${siteUrl}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...projects.map((project) => ({ url: `${siteUrl}/projects/${project.slug}`, lastModified: project.publishedAt, changeFrequency: "yearly" as const, priority: 0.6 })),
    ...areas.map((area) => ({ url: `${siteUrl}/areas/${area.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
