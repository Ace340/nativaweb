/** Public facts about the site, kept in one place so a domain change is one edit. */
export const SITE_URL = "https://www.naitive.store";
export const SITE_NAME = "Nativa Handbags";
export const ETSY_SHOP_URL = "https://www.etsy.com/ca/shop/NativaCollectiveCA";

/** Sections of the Landing Page, linked from the menu and the footer. */
export const SECTION_LINKS = [
  { label: "The bags", href: "/#products" },
  { label: "How they’re made", href: "/#how-its-made" },
  { label: "The artisan", href: "/#artisan" },
  { label: "Questions", href: "/#faq" },
] as const;
