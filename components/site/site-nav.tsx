"use client";

import { useState } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { ETSY_SHOP_URL } from "@/lib/site";

const LINKS = [
  { label: "The bags", href: "/#products" },
  { label: "How they’re made", href: "/#how-its-made" },
  { label: "The artisan", href: "/#artisan" },
  { label: "Questions", href: "/#faq" },
] as const;

type SiteNavProps = {
  /** Direct Channel gate (ADR-0002): read server-side, passed down. */
  shopEnabled: boolean;
  /** On the Landing Page the big logo scrolls into the bar, so the bar starts without one. */
  logoDocks?: boolean;
};

export function SiteNav({ shopEnabled, logoDocks = false }: SiteNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="nv-nav" data-site-nav data-docked={logoDocks ? "false" : "true"} data-open={open}>
      <nav aria-label="Primary">
        <div className="nv-nav-row">
          <Link href="/" className="nv-nav-logo" aria-label="Nativa, home" data-nav-logo>
            <Wordmark />
          </Link>

          <ul className="nv-nav-links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>

          <div className="nv-nav-end">
            <button
              type="button"
              className="nv-menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
            {shopEnabled ? (
              <Link href="/shop" className="nv-btn nv-btn-sm">Shop</Link>
            ) : (
              <a
                href={`${ETSY_SHOP_URL}?utm_source=nativaweb&utm_medium=nav`}
                target="_blank"
                rel="noopener noreferrer"
                className="nv-btn nv-btn-sm"
              >
                Etsy shop
              </a>
            )}
          </div>
        </div>

        <ul id="site-menu" className="nv-menu" hidden={!open}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
