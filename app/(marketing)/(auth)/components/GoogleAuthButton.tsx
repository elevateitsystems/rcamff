"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function GoogleAuthButton({
  next = "/dashboard",
  variant = "default",
}: {
  next?: string;
  variant?: "default" | "auth-panel";
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const continueWithGoogle = async () => {
    setPending(true);
    setError("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      window.location.assign(next);
      return;
    }

    const supabase = createClient();
    const callback = new URL("/auth/callback", window.location.origin);
    callback.searchParams.set("next", next);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback.toString() },
    });

    if (oauthError) {
      setError(oauthError.message);
      setPending(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={continueWithGoogle}
        disabled={pending}
        className={`flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white px-4 font-bold text-[#172738] transition-colors hover:bg-white/90 disabled:opacity-60 ${
          variant === "auth-panel" ? "h-12 text-sm" : "py-2.5 text-xs"
        }`}
      >
        <span className="text-base font-extrabold text-blue-500">G</span>
        {pending ? "Connecting…" : "Continue with Google"}
      </button>
      {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
      <div className={`flex items-center gap-3 text-white/30 ${variant === "auth-panel" ? "my-6 text-xs" : "my-5 text-[10px] font-bold uppercase tracking-wider"}`}>
        <span className="h-px flex-1 bg-white/10" />
        {variant === "auth-panel" ? "or" : "or continue with email"}
        <span className="h-px flex-1 bg-white/10" />
      </div>
    </div>
  );
}
