import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pixel Quest — Lucky Immanuel Sitanggang",
    short_name: "Lucky.EXE",
    description:
      "Interactive pixel-art resume of Lucky Immanuel Sitanggang, software engineer and AI developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#14122B",
    theme_color: "#14122B",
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
