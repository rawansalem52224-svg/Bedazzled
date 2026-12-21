import type { MetadataRoute } from "next";
import { galleryPieces, blogPosts } from "@/lib/data";

const siteUrl = "https://bedazzled-five.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/gallery",
    "/events",
    "/blog",
    "/volunteer",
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
