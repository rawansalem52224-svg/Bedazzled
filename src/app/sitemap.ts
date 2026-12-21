import type { MetadataRoute } from "next";
import { galleryPieces } from "@/lib/data";
import { getPublishedPosts } from "@/lib/posts";

const siteUrl = "https://bedazzled-five.vercel.app";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getPublishedPosts();
  const staticRoutes = [
    "",
    "/about",
    "/gallery",
    "/events",
    "/blog",
    "/volunteer",
    "/write-for-us",
    "/donate",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  const galleryRoutes = galleryPieces.map((piece) => ({
    url: `${siteUrl}/gallery/${piece.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticRoutes, ...galleryRoutes, ...blogRoutes];
}
