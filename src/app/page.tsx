import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";
import { ClassicMode } from "@/components/classic/ClassicMode";
import { GameLoader } from "@/components/game/GameLoader";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteConfig.url,
  email: `mailto:${profile.email}`,
  jobTitle: profile.role,
  description: profile.summary,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bukittinggi",
    addressRegion: "West Sumatra",
    addressCountry: "ID",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Institut Teknologi Sumatera (ITERA)",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  knowsAbout: profile.skillGroups.flatMap((group) =>
    group.skills.map((skill) => skill.name),
  ),
  hasCredential: profile.achievements
    .filter((achievement) => achievement.kind === "certificate")
    .map((achievement) => ({
      "@type": "EducationalOccupationalCredential",
      name: achievement.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: achievement.issuer },
    })),
};

export default function HomePage() {
  return (
    <>
      <a href="#quest-main" className="skip-link skip-game">
        Skip to the interactive resume
      </a>
      <a href="#classic-main" className="skip-link skip-classic">
        Skip to the main content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ClassicMode />
      <GameLoader profile={profile} projects={projects} />
    </>
  );
}
