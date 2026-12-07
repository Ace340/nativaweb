import { Fragment } from "react";
import Image from "next/image";
import { getNavLinks } from "@/components/landing/landing-data";

type FooterSectionProps = {
  /** Direct Channel gate (ADR-0002) — read server-side, passed down. */
  shopEnabled?: boolean;
};

export function FooterSection({ shopEnabled = false }: FooterSectionProps) {
  const links = getNavLinks(shopEnabled);

  return (
    <footer role="contentinfo" aria-label="Site footer" className="px-6 pb-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 rounded-2xl border border-[rgba(189,188,178,0.25)] bg-[rgba(44,60,20,0.85)] p-8 shadow-2xl shadow-black/50 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col items-center gap-2 lg:items-start">
          <Image
            src="/logo.svg"
            alt="Naitive Handbags Logo"
            width={56}
            height={56}
            className="h-12 w-auto sm:h-14 transition-transform hover:scale-105"
          />
          <p className="text-xs text-[var(--text-muted)]">© {new Date().getFullYear()} NTV. All rights reserved.</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-6 text-sm text-[var(--text-muted)] lg:flex-nowrap">
            {links.map((link, index) => (
              <Fragment key={link.href}>
                <li>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[var(--text-primary)] focus-visible:text-[var(--text-primary)]"
                  >
                    {link.label}
                  </a>
                </li>
                {index < links.length - 1 && (
                  <li className="text-[rgba(189,188,178,0.4)]">|</li>
                )}
              </Fragment>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}