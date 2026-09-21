import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shivam Hegadi, an engineering journal",
    template: "%s, Shivam Hegadi",
  },
  description:
    "3D printing, electronics, PCB design, CAD, programming and robotics projects, documented as I build them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="paper-texture min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 mx-auto w-full max-w-4xl px-5 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
