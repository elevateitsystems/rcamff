"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toggleSaved, useLearning, type SavedKind } from "@/lib/store/learning";
import { useHydrated } from "@/lib/store/local";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";
import { toast } from "./Toast";

const base = "inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition";

/** Save / unsave a Knowledge Base article or Glossary entry for the signed-in (demo) user. */
export function BookmarkButton({ kind, slug, label }: { kind: SavedKind; slug: string; label: string }) {
  const user = useOptionalSessionUser();
  const pathname = usePathname();
  if (!user) {
    return <Link href={`/login?redirectTo=${encodeURIComponent(pathname)}`} className={`${base} border-border-subtle text-white/70 hover:border-brand-400/60 hover:text-white`}><Bookmark className="h-4 w-4" /> Log in to save</Link>;
  }
  return <SignedInBookmark userId={user.id} kind={kind} slug={slug} label={label} />;
}

function SignedInBookmark({ userId, kind, slug, label }: { userId: string; kind: SavedKind; slug: string; label: string }) {
  const learning = useLearning(userId);
  const hydrated = useHydrated();
  const saved = (kind === "article" ? learning.savedArticles : learning.savedGlossary).includes(slug);
  return (
    <button
      type="button"
      disabled={!hydrated}
      aria-pressed={saved}
      onClick={() => {
        const nowSaved = toggleSaved(userId, kind, slug);
        toast(nowSaved ? `Saved “${label}” to your profile.` : `Removed “${label}” from saved content.`, nowSaved ? "success" : "info");
      }}
      className={`${base} ${saved ? "border-brand-400/60 bg-brand-400/10 text-brand-300" : "border-border-subtle text-white/75 hover:border-brand-400/60 hover:text-white"}`}
    >
      {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}{saved ? "Saved" : "Save"}
    </button>
  );
}
