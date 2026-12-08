import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/metadata";
import { getAllPosts } from "@/lib/blog";
import { projectsInOrder } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Base routes
  const routes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
  ];

  // Dynamic project routes
  const projectRoutes = projectsInOrder.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // The blog, while it has published posts (drafts never appear).
  const posts = getAllPosts();
  const blogRoutes = posts.length
    ? [
        {
          url: `${baseUrl}/blog`,
          lastModified: new Date(`${posts[0].date}T00:00:00Z`),
          changeFrequency: "weekly" as const,
          priority: 0.8,
        },
        ...posts.map((post) => ({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(`${post.date}T00:00:00Z`),
          changeFrequency: "yearly" as const,
          priority: 0.7,
        })),
      ]
    : [];

  return [...routes, ...projectRoutes, ...blogRoutes];
}
