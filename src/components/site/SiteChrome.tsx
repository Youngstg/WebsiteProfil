import Link from "next/link";
import { profile } from "@/data/profile";
import { PixelIcon } from "@/components/ui/PixelIcon";

export function SiteHeader() {
  return (
    <header className="classic-header">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="font-pixel text-[11px] leading-6 text-yellow">
          LUCKY<span className="text-magenta">.EXE</span>
        </Link>
        <nav
          aria-label="Site sections"
          className="flex items-center gap-4"
        >
          <Link href="/" className="classic-nav-link">
            Home
          </Link>
          <Link href="/projects" className="classic-nav-link">
            Inventory
          </Link>
          <Link href="/#contact" className="classic-nav-link">
            Contact
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            className="pixel-btn pixel-btn--ghost pixel-btn--small hidden sm:inline-flex"
            download
          >
            <PixelIcon name="download" className="h-3 w-3" />
            CV
          </a>
          <Link href="/" className="pixel-btn pixel-btn--small">
            <PixelIcon name="arrow-left" className="h-3 w-3" />
            Portfolio
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-cream/15 bg-ink-2/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-cream/60 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>
          © {year} {profile.name}. Original pixel-art interactive resume.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-4">
          <a
            href={profile.socials.find((social) => social.id === "github")?.url}
            className="underline underline-offset-4 hover:text-yellow"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub
          </a>
          <a
            href={profile.socials.find((social) => social.id === "linkedin")?.url}
            className="underline underline-offset-4 hover:text-yellow"
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="underline underline-offset-4 hover:text-yellow"
          >
            Email
          </a>
          <Link
            href="/projects"
            className="underline underline-offset-4 hover:text-yellow"
          >
            All projects
          </Link>
        </nav>
      </div>
    </footer>
  );
}
