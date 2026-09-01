import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "./icons";

type ButtonVariant = "primary" | "secondary";
type ButtonRounded = "full" | "xl";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  rounded?: ButtonRounded;
  icon?: ReactNode;
  showArrow?: boolean;
  external?: boolean;
  className?: string;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-500 text-[#04120f] hover:bg-brand-400 focus-visible:outline-brand-400",
  secondary:
    "bg-surface text-white border border-border-strong hover:bg-surface-hover focus-visible:outline-white/40",
};

const roundedStyles: Record<ButtonRounded, string> = {
  full: "rounded-full",
  xl: "rounded-xl",
};

export function Button({
  href,
  children,
  variant = "primary",
  rounded = "full",
  icon,
  showArrow = false,
  external = false,
  className = "",
  fullWidth = false,
}: ButtonProps) {
  const isExternal = external || href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
        roundedStyles[rounded]
      } ${variantStyles[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {icon}
      {children}
      {showArrow && (
        <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
}
