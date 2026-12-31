import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { bags } from "@/lib/bags";
import { ETSY_SHOP_URL, SECTION_LINKS } from "@/lib/site";

type SiteFooterProps = {
  /** Direct Channel gate (ADR-0002): read server-side, passed down. */
  shopEnabled: boolean;
  instagramUrl: string;
};

export function SiteFooter({ shopEnabled, instagramUrl }: SiteFooterProps) {
  return (
    <footer className="nv-footer">
      <div className="nv-footer-in">
        <div>
          <Link href="/" className="nv-footer-logo" aria-label="Nativa, home"><Wordmark /></Link>
          <p>© {new Date().getFullYear()} Nativa</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {SECTION_LINKS.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
            {bags.map((bag) => (
              <li key={bag.slug}><Link href={`/bags/${bag.slug}`}>{bag.name}</Link></li>
            ))}
            <li><Link href="/artisan">Doña Angélica</Link></li>
            {shopEnabled ? <li><Link href="/shop">Shop</Link></li> : null}
            <li>
              <a href={`${ETSY_SHOP_URL}?utm_source=nativaweb&utm_medium=footer`} target="_blank" rel="noopener noreferrer">Etsy</a>
            </li>
            <li><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
