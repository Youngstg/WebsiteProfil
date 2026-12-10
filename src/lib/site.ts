const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://luckystg.vercel.app";

export const siteConfig = {
  name: "Lucky Immanuel Sitanggang",
  shortName: "Lucky",
  role: "Software Engineer · AI & Full-stack",
  title: "Lucky Immanuel Sitanggang — Software Engineer & AI",
  description:
    "Informatics graduate building AI and full-stack apps for accessibility: an AAC app for children with cerebral palsy, SIBI sign language recognition (97.2%), and campus web platforms.",
  url: rawUrl.replace(/\/$/, ""),
  ogImage: "/og-image.png",
  email: "immanuelsgt@gmail.com",
  github: "https://github.com/Youngstg",
  linkedin: "https://linkedin.com/in/luckyimmanuel",
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
