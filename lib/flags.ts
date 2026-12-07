/**
 * Feature flags — server-side reads only.
 *
 * Server-only by convention (see lib/shopify/cart.ts): call these from
 * Server Components / Server Actions and pass the resulting boolean to
 * Client Components as a plain prop. No component ever reads env vars on
 * the client.
 */

/**
 * Predicate: is the Direct Channel (Shopify shop/cart) open?
 *
 * SHOP_ENABLED="true" exposes /shop, /shop/[handle], and /cart (dev, and
 * production on launch day — ADR-0002). Any other value keeps the site
 * Etsy-led: those routes redirect to the landing page's products section
 * and no commerce links render.
 */
export function isShopEnabled(): boolean {
  return process.env.SHOP_ENABLED === "true";
}
