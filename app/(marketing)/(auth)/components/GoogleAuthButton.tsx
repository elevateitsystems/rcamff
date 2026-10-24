"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { continueWithGoogleDemo } from "@/lib/actions/auth";

function GoogleLogo() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.2l5.7-5.7C34.2 6.3 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.2-.1-2.3-.4-3.5Z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.2l5.7-5.7C34.2 6.3 29.4 4 24 4c-7.7 0-14.4 4.4-17.7 10.7Z" />
      <path fill="#4CAF50" d="m24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.1 26.8 36 24 36c-5.3 0-9.7-3.3-11.5-7.9l-6.5 5C9.3 39.5 16.1 44 24 44Z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1 2.7-2.8 4.8-5 5.5l6.3 5.3C40.4 35.3 44 30.2 44 24c0-1.2-.1-2.3-.4-3.5Z" />
    </svg>
  );
}

export function GoogleAuthButton({
  next = "/dashboard",
  intent = "signin",
  variant = "default",
}: {
  next?: string;
  intent?: "signin" | "signup";
  variant?: "default" | "auth-panel";
}) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const continueWithGoogle = async () => {
    setPending(true);
    setError("");

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      // Demo mode: start a demo session instead of the Google OAuth round trip.
      await continueWithGoogleDemo(intent);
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
        <GoogleLogo />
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
