import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/settings";
import "./globals.css";

// Settings change at runtime, so no page is prerendered with old ones.
export const dynamic = "force-dynamic";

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
      <body className="min-h-screen flex flex-col font-serif text-[1.0625rem]">
        <Header />
        <main className="flex-1 w-full pb-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
