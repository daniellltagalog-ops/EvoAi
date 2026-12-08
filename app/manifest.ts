import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EvoAI",
    short_name: "EvoAI",
    description: "Fast, smart, and free AI assistant created by Daniel Tagalog.",
    start_url: "/",
    display: "standalone",
    background_color: "#131316",
    theme_color: "#131316",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
