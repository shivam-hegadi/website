import { getSettings } from "@/lib/settings";

export default async function Footer() {
  const { socialLinks } = await getSettings();
  const links = socialLinks.length
    ? socialLinks
    : [{ label: "GitHub", url: "https://github.com/shivam-hegadi" }];

  return (
    <footer className="mt-12">
      <div className="mx-auto max-w-4xl px-5 py-8 border-t border-line text-sm text-inklight flex flex-wrap gap-4">
        {links.map((link) => (
          <a key={link.url} href={link.url} className="hover:underline">
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
