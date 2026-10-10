"use client";

import { useTransition } from "react";
import { logout } from "@/lib/actions/auth";
import { LogoutIcon } from "./icons";

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  function handleLogout() {
    startTransition(async () => {
      await logout();
    });
  }

  return (
    <form action={logout}>
      <button
        type="submit"
        disabled={isPending}
        title="Log out"
        className="p-1 text-white/40 hover:text-red-400 transition-colors disabled:opacity-50"
      >
        <LogoutIcon className="h-3.5 w-3.5" />
      </button>
    </form>
  );
}
