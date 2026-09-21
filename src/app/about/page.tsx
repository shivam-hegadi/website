import type { Metadata } from "next";
import Tag from "@/components/Tag";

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

export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">About</h1>

      <div className="mb-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          What I work on
        </h2>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          Usual toolbox
        </h2>
        <ul className="space-y-1 text-inklight text-sm">
          {TOOLBOX.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-rust">-</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="font-mono text-xs uppercase tracking-widest text-inklight mb-3">
          Contact
        </h2>
        <p className="text-inklight text-sm">
          Questions, corrections, or build notes are welcome at{" "}
          <a
            href="https://github.com/shivamhegadi"
            className="text-rust hover:underline"
          >
            github.com/shivamhegadi
          </a>
          .
        </p>
      </div>
    </div>
  );
}
