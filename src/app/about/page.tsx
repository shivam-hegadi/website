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
  "KiCad",
  "Fusion 360",
  "VS Code / PlatformIO",
  "A drawer of connectors I never label properly",
];

export default function AboutPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">About</h1>

      <div className="space-y-4 text-inklight leading-relaxed mb-10">
        <p>
          I'm Shivam Hegadi. I design and build things, mostly a mix of 3D printed parts,
          circuit boards, and the code that runs on them. This site is where I document that
          work so I can look back on it later, and so anyone trying to build something
          similar has an actual reference instead of a spec sheet.
        </p>
        <p>
          I got into this because I wanted to make a specific thing exist and figuring out
          the fastest path there kept meaning "learn one more skill." CAD to design a part,
          a 3D printer to make it real, electronics to make it do something, a PCB to make
          the wiring less of a mess, and code to tie it all together. Somewhere in there it
          became the actual hobby instead of a means to an end.
        </p>
        <p>
          Most projects on this site went through at least one failed version before the one
          that's shown. I try to keep that part in, including the design mistakes, the
          wrong-size bolts, and the firmware bugs that took three days to find. That's most
          of what actually happens when you build something, so it should be part of the
          writeup.
        </p>
      </div>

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
          Replace this with your actual contact details (email, GitHub, etc.) before
          publishing. This is placeholder text.
        </p>
      </div>
    </div>
  );
}
