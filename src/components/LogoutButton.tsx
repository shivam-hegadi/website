"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="font-sans text-xs border border-line px-2 py-1 rounded-sm hover:border-ink transition-colors"
    >
      log out
    </button>
  );
}
