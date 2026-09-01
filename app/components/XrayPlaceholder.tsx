/**
 * Placeholder for the hero chest X-ray image.
 * Swap this out for a real <Image src="..."> once the asset is ready.
 */
export function XrayPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex aspect-[4/3.4] items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-linear-to-br from-surface to-background ${className}`}
    >
      <svg
        viewBox="0 0 200 220"
        className="h-3/4 w-3/4 text-white/10"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M75 20c-14 18-23 40-23 68 0 40 14 65 28 92" />
        <path d="M125 20c14 18 23 40 23 68 0 40-14 65-28 92" />
        <path d="M100 15v190" />
        <path d="M84 78c9 7 18 7 27 0s18-7 27 0" />
        <path d="M84 118c9 7 18 7 27 0s18-7 27 0" />
        <path d="M84 158c9 7 18 7 27 0s18-7 27 0" />
      </svg>

      <span className="absolute bottom-3 left-3 rounded-md border border-border-subtle bg-background/80 px-2 py-1 text-[10px] font-medium text-white/40">
        Sample report image
      </span>
    </div>
  );
}
