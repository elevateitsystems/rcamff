import Image from "next/image";

interface BrandLoaderProps {
  label?: string;
  sublabel?: string;
  /** block: fills a page section (default). screen: full-viewport overlay. inline: compact, for buttons and rows. */
  variant?: "block" | "screen" | "inline";
  size?: number;
}

/** Loading indicator built on the WriteXrayReports logo: an orbiting ring around a softly breathing mark. */
export function BrandLoader({ label = "Loading", sublabel, variant = "block", size }: BrandLoaderProps) {
  const px = size ?? (variant === "inline" ? 22 : 72);
  const mark = (
    <span className={`wxr-loader ${variant === "inline" ? "wxr-loader-inline" : ""}`} role="status" aria-live="polite" aria-busy="true">
      <span className="wxr-loader-mark" style={{ "--loader-size": `${px}px` } as React.CSSProperties}>
        <span className="wxr-loader-halo" />
        <span className="wxr-loader-ring" />
        <Image src="/assets/WXR-White-Logo-Transparent.png" alt="" width={px} height={px} className="wxr-loader-logo" priority={variant !== "inline"} unoptimized />
      </span>
      {label && <span className="wxr-loader-label">{label}</span>}
      {sublabel && variant !== "inline" && <span className="wxr-loader-sub">{sublabel}</span>}
    </span>
  );
  if (variant === "screen") return <div className="wxr-loader-screen">{mark}</div>;
  if (variant === "block") return <div className="wxr-loader-block">{mark}</div>;
  return mark;
}
