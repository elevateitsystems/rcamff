"use client";

import { useState } from "react";
import { Bookmark, Check, ThumbsDown, ThumbsUp } from "lucide-react";

export function SaveArticleButton() {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <button
      type="button"
      aria-label={isSaved ? "Remove this article from saved guides" : "Save this article"}
      aria-pressed={isSaved}
      onClick={() => setIsSaved((saved) => !saved)}
      className={`grid h-9 w-9 place-items-center rounded-lg border transition ${
        isSaved
          ? "border-brand-400/35 bg-brand-400/15 text-brand-300"
          : "border-white/10 bg-background/40 text-white/45 hover:border-brand-400/30 hover:text-brand-300"
      }`}
    >
      {isSaved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
    </button>
  );
}

export function ArticleFeedback() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <section className="rounded-xl border border-white/[0.09] bg-surface/55 p-4 shadow-lg">
      <h2 className="text-xs font-extrabold text-white">Was this guide helpful?</h2>
      <p className="mt-1 text-[10px] leading-4 text-white/40">
        {answer ? "Thanks for helping us improve our learning resources." : "Your feedback helps improve our learning resources."}
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-label="This guide was helpful"
          aria-pressed={answer === "yes"}
          onClick={() => setAnswer("yes")}
          className={`grid h-9 flex-1 place-items-center rounded-lg border transition ${
            answer === "yes"
              ? "border-brand-400/35 bg-brand-400/15 text-brand-300"
              : "border-white/10 bg-background/40 text-white/45 hover:border-brand-400/30 hover:text-brand-300"
          }`}
        >
          <ThumbsUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="This guide was not helpful"
          aria-pressed={answer === "no"}
          onClick={() => setAnswer("no")}
          className={`grid h-9 flex-1 place-items-center rounded-lg border transition ${
            answer === "no"
              ? "border-brand-400/35 bg-brand-400/15 text-brand-300"
              : "border-white/10 bg-background/40 text-white/45 hover:border-brand-400/30 hover:text-brand-300"
          }`}
        >
          <ThumbsDown className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
