import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "About" };

const TOPICS = [
  "3D Printing",
  "Electronics",
  "PCB Design",
  "CAD",
  "Programming",
  "Robotics",
];

const TOOLBOX = [
  "3D printer (FDM)",
  "Soldering iron and hot air station",
  "Multimeter and bench power supply",
  "Digital calipers",
  "KiCad",
  "Fusion 360",
  "VS Code / PlatformIO",
];

export default async function AboutPage() {
  const settings = await getSettings();
  if (!settings.showAbout) notFound();
  const links = settings.socialLinks.length
    ? settings.socialLinks
    : [{ label: "GitHub", url: "https://github.com/shivam-hegadi" }];

  return (
    <Container>
      <h1 className="font-sans text-3xl font-bold mb-6">About</h1>

      {settings.bio && <p className="mb-10 whitespace-pre-line">{settings.bio}</p>}

      <div className="mb-10">
        <h2 className="font-sans text-sm font-bold mb-3">
          What I work on
        </h2>
        <p>{TOPICS.join(", ")}</p>
      </div>

      <div className="mb-10">
        <h2 className="font-sans text-sm font-bold mb-3">
          Usual toolbox
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          {TOOLBOX.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-sans text-sm font-bold mb-3">
          Contact
        </h2>
        <p>Questions, corrections, or build notes are welcome.</p>
        <ul className="mt-2 space-y-1">
          {settings.contactEmail && (
            <li>
              <a href={`mailto:${settings.contactEmail}`} className="text-accent hover:underline">
                {settings.contactEmail}
              </a>
            </li>
          )}
          {links.map((link) => (
            <li key={link.url}>
              <a href={link.url} className="text-accent hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
