"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function LogoutButton({ endpoint = "/api/student/logout", to = "/login" }: { endpoint?: string; to?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch(endpoint, { method: "POST" }).catch(() => undefined);
        router.push(to);
        router.refresh();
      }}
      className="btn-secondary shrink-0"
    >
      <LogOut className="h-4 w-4" /> Log out
    </button>
  );
}
