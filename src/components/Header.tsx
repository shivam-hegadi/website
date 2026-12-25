import Link from "next/link";
import { getSettings } from "@/lib/settings";

export default async function Header() {
  const settings = await getSettings();

  const navLinks = [
    settings.showBlog && { href: "/blog", label: "Writing" },
    settings.showProjects && { href: "/projects", label: "Projects" },
    settings.showAbout && { href: "/about", label: "About" },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <header className="bg-band text-white font-sans">
      <div className="mx-auto max-w-4xl px-5 py-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/" className="font-bold">
          {settings.authorName}
        </Link>
        <nav className="flex gap-5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="relative after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-white motion-safe:after:transition-transform hover:after:scale-x-100">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
