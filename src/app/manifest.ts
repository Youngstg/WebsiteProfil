import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lucky Immanuel Sitanggang — Interactive Resume",
    short_name: "Lucky",
    description:
      "Illustrated interactive resume of Lucky Immanuel Sitanggang, software engineer and AI developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF7EA",
    theme_color: "#F2B544",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
