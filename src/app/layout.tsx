import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Shivam Hegadi",
    template: "%s, Shivam Hegadi",
  },
  description:
    "3D printing, electronics, PCB design, CAD, programming and robotics projects, documented as I build them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-serif text-[1.0625rem]">
        <Header />
        <main className="flex-1 w-full pb-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
