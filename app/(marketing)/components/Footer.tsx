import Link from "next/link";
import { BrandLogo } from "@/app/components/BrandLogo";
import { Mail, MapPin } from "lucide-react";

const footerGroups = [
  {
    title: "Platform",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Cases", href: "/cases" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Support", href: "/support" },
      {
        label: "Legal",
        href: "https://docs.google.com/document/d/1MDmK02SpbHmbqigQSAiKDM51VCK9g11ViRY7FFH4ti4/edit?usp=drive_link",
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#132333]">
      <div className="mx-auto max-w-7xl px-5 pb-7 pt-12 sm:px-8 lg:px-12 lg:pt-16">
        <div className="grid gap-10 border-b border-white/[0.08] pb-10 md:grid-cols-[1.5fr_1fr_1fr_1.25fr]">
          <div className="max-w-sm">
            <BrandLogo />
            <p className="mt-4 text-sm leading-6 text-white/50">
              Structured radiographic reporting practice that helps healthcare students turn knowledge into confident clinical performance.
            </p>
            <p className="mt-5 text-sm font-semibold text-brand-400">Practice. Get feedback. Get better.</p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/85">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-sm text-white/50 transition-colors hover:text-brand-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/85">Get in touch</h2>
            <div className="mt-4 space-y-3 text-sm text-white/50">
              <Link href="/support" className="flex items-center gap-2.5 transition-colors hover:text-brand-300">
                <Mail className="h-4 w-4 text-brand-400" />
                Contact support
              </Link>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-brand-400" />
                Built for students worldwide
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-white/35 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <p>WRITEXRAYREPORTS</p>
            <p>ABN 31 535 508 174</p>
            <p>Australia</p>
            <a href="mailto:help@writexrayreports.com" className="transition-colors hover:text-brand-300">
              help@writexrayreports.com
            </a>
          </div>
          <p className="max-w-2xl sm:text-right">
            WriteXrayReports is an educational platform only and is not intended to provide medical advice, diagnosis or treatment, or replace qualified clinical judgement.
          </p>
        </div>
      </div>
    </footer>
  );
}
