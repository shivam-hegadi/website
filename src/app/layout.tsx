import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/settings";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    title: {
      default: settings.siteTitle,
      template: `%s, ${settings.authorName}`,
    },
    description: settings.seoDescription,
    ...(settings.ogImage ? { openGraph: { images: [settings.ogImage] } } : {}),
    ...(settings.favicon ? { icons: { icon: settings.favicon } } : {}),
  };
}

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
