import Link from "next/link";
import Container from "@/components/Container";
import { readSettings } from "@/lib/settings";
import SettingsForm from "@/components/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  // A failed read must not fill the form with defaults that a save would then store.
  const settings = await readSettings();

  return (
    <Container>
      <div className="mb-6">
        <Link href="/admin" className="font-sans text-sm text-accent hover:underline">
          &larr; back to admin
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <SettingsForm settings={settings} />
    </Container>
  );
}
