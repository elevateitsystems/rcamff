import Image from "next/image";
import { ImageOff } from "lucide-react";

interface XrayImageProps {
  src?: string;
  alt: string;
  /** Shown on the placeholder, e.g. "Knee · AP". */
  label: string;
  sizes: string;
  priority?: boolean;
  fit?: "contain" | "cover";
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * A radiograph, or — when no case image has been supplied yet — a clearly labelled demo
 * placeholder. Unrelated images are never substituted for missing clinical images.
 */
export function XrayImage({ src, alt, label, sizes, priority, fit = "contain", compact, className = "", style }: XrayImageProps) {
  if (src) {
    // Uploaded images are served from the backend's file storage, whose host is not configured for optimisation.
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={/^https?:/.test(src)} className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`} style={style} />;
  }
  return (
    <div className={`absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_40%,#1f3346,#05080d_70%)] p-3 text-center ${className}`} role="img" aria-label={`Demo placeholder: ${label}`}>
      <div className="flex flex-col items-center gap-1.5">
        <ImageOff className={compact ? "h-5 w-5 text-white/35" : "h-8 w-8 text-white/35"} />
        <span className={`${compact ? "text-[9px]" : "text-xs"} font-bold uppercase tracking-wider text-white/70`}>{label}</span>
        {!compact && <span className="max-w-[16rem] text-[11px] leading-4 text-white/45">Demo placeholder — case image pending from the client.</span>}
      </div>
    </div>
  );
}
