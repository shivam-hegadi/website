import Link from "next/link";

const NAV_LINKS = [
  { href: "/blog", label: "Writing" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="bg-band text-white font-sans">
      <div className="mx-auto max-w-4xl px-5 py-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link href="/" className="font-bold">
          Shivam Hegadi
        </Link>
        <nav className="flex gap-5">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline underline-offset-4">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
