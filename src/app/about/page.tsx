import type { Metadata } from "next";
import Container from "@/components/Container";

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
    <Container>
      <h1 className="font-sans text-3xl font-bold mb-6">About</h1>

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
        <p>
          Questions, corrections, or build notes are welcome at{" "}
          <a
            href="https://github.com/shivam-hegadi"
            className="text-accent hover:underline"
          >
            github.com/shivam-hegadi
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
