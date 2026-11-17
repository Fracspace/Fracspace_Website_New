import type { MetadataRoute } from "next";
import { blogsData } from "@/data/blogsData";

export const dynamic = "force-static";

const BASE_URL = "https://fracspace.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date().toISOString();

  // Core Static Marketing & Product Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/properties/`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blogs/`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about/`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact/`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/download/`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacypolicy/`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/termsofuse/`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/refundpolicy/`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  // Dynamic Blog Articles & Knowledge Base
  const blogRoutes: MetadataRoute.Sitemap = [];

  blogsData.forEach((post) => {
    // Canonical post URL
    blogRoutes.push({
      url: `${BASE_URL}/blogs/${post.slug}/`,
      lastModified: post.date ? new Date(post.date).toISOString() : currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    });

    // Alias / Keyword Variant URLs
    if (post.aliases && Array.isArray(post.aliases)) {
      post.aliases.forEach((alias) => {
        blogRoutes.push({
          url: `${BASE_URL}/blogs/${alias}/`,
          lastModified: post.date ? new Date(post.date).toISOString() : currentDate,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      });
    }
  });

  return [...staticRoutes, ...blogRoutes];
}
