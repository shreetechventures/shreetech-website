import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shree Tech Pvt. Ltd.",
    short_name: "Shree Tech",
    description:
      "Technology Partner for Growing Businesses",

    start_url: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#2563EB",

    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}