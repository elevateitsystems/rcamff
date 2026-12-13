"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { toggleSaved, useLearningQuery, type SavedKind } from "@/lib/store/learning";
import { useOptionalSessionUser } from "@/app/components/SessionProvider";

const base = "inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition";

/** Save / unsave a Knowledge Base article or Glossary entry for the signed-in member. */
export function BookmarkButton({ kind, slug }: { kind: SavedKind; slug: string; label: string }) {
  const user = useOptionalSessionUser();
  const pathname = usePathname();
  if (!user) {
    return <Link href={`/login?redirectTo=${encodeURIComponent(pathname)}`} className={`${base} border-border-subtle text-white/70 hover:border-brand-400/60 hover:text-white`}><Bookmark className="h-4 w-4" /> Log in to save</Link>;
  }
  return <SignedInBookmark kind={kind} slug={slug} />;
}

function SignedInBookmark({ kind, slug }: { kind: SavedKind; slug: string }) {
  const learning = useLearningQuery();
  const [busy, setBusy] = useState(false);
  const saved = !!learning.data && (kind === "article" ? learning.data.savedArticles : learning.data.savedGlossary).includes(slug);
  return (
    <button
      type="button"
      disabled={!learning.data || busy}
      aria-pressed={saved}
      onClick={async () => {
        setBusy(true);
        try {
          await toggleSaved(kind, slug);
        } catch {
          // The failure is reported by the shared notification layer.
        } finally {
          setBusy(false);
        }
      }}
      className={`${base} ${saved ? "border-brand-400/60 bg-brand-400/10 text-brand-300" : "border-border-subtle text-white/75 hover:border-brand-400/60 hover:text-white"}`}
    >
      {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}{saved ? "Saved" : "Save"}
    </button>
  );
}
