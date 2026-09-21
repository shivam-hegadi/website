import Link from "next/link";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/login", label: "Login" },
];

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-4xl px-5 py-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <Link href="/" className="group">
          <span className="font-mono text-xs uppercase tracking-widest text-inklight block mb-1">
            an engineering journal
          </span>
          <span className="text-xl font-bold text-ink group-hover:text-rust transition-colors">
            Shivam Hegadi
          </span>
        </Link>
        <nav className="flex gap-5 font-mono text-sm">
          {NAV_LINKS.map((link) => (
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
