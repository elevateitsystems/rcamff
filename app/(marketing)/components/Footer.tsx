import { socialLinks } from "@/app/lib/content";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-subtle pt-8 pb-6 sm:mt-24">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between sm:gap-4">
        <p className="order-3 text-sm text-white/40 sm:order-1">
          © 2026 Documint
        </p>

        <div className="order-1 flex items-center gap-5 sm:order-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/40 transition-colors duration-150 hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="order-2 text-sm text-white/40 sm:order-3">
          Designed by{" "}
          <a
            href="https://framer.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-400 underline-offset-2 transition-colors duration-150 hover:text-brand-300 hover:underline"
          >
            Framestack
          </a>
        </p>
      </div>
    </footer>
  );
}
