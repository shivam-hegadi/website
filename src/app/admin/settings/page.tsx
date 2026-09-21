import Link from "next/link";
import { getSettings } from "@/lib/settings";
import SettingsForm from "@/components/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link href="/admin" className="font-mono text-sm text-rust hover:underline">
          &larr; back to admin
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <SettingsForm settings={settings} />
    </div>
  );
}
