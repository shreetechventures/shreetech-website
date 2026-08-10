import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: "https://shreetech.in/sitemap.xml",

    host: "https://shreetech.in",
  };
}