import Link from "next/link";
import { getSettings } from "@/lib/settings";

export default async function Header() {
  const settings = await getSettings();

  const navLinks = [
    settings.showProjects && { href: "/projects", label: "Projects" },
    settings.showBlog && { href: "/blog", label: "Blog" },
    settings.showAbout && { href: "/about", label: "About" },
    { href: "/login", label: "Login" },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-4xl px-5 py-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <Link href="/" className="group">
          <span className="font-mono text-xs uppercase tracking-widest text-inklight block mb-1">
            {settings.tagline}
          </span>
          <span className="text-xl font-bold text-ink group-hover:text-rust transition-colors">
            {settings.authorName}
          </span>
        </Link>
        <nav className="flex gap-5 font-mono text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-inklight hover:text-rust transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
