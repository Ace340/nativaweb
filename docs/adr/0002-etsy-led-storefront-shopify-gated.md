# Etsy-led storefront with the Shopify commerce feature-gated

The business is building up Inventory toward the Direct Channel launch: currently two Products (Ambar and Frida), one Variant each, with the physical bags on hand at home. Until Inventory justifies a direct store, the live website sells through the Etsy Channel: it showcases both products and hands buyers to the Etsy listings (UTM-tagged so Etsy Stats can attribute site-driven sales), alongside in-person Fair Sales. The completed and verified Shopify integration (ADR-0001) stays in the codebase but is disabled in production behind a `SHOP_ENABLED` flag, and continues to be developed and tested locally in the meantime.

## Considered Options

- **Etsy-led, feature-gated (chosen)** — the live site has an honest, working buy path today at two products; Etsy absorbs checkout, payment, and order admin while the business builds Inventory. The Shopify investment is preserved and cheap to revive.
- **Keep the Shopify storefront live** — a one-product store next to the Etsy listings splits stock and attention, with overselling risk while Inventory is thin.
- **Delete the shop/cart code** — discards verified work and its test coverage; reviving the Direct Channel would mean a rebuild.

## Consequences

- With `SHOP_ENABLED=false` (production), `/shop`, `/shop/[handle]`, and `/cart` redirect to the landing page's products section, and the navbar exposes no Shop link. With `SHOP_ENABLED=true` (dev, later production), the full Shopify catalog/cart/checkout works exactly as built under ADR-0001.
- The two product entries in `landing-data.ts` are a deliberate exception to ADR-0001's no-duplication rule: they carry marketing copy and Etsy links only — never price or stock data.
- The site displays no price for the Products in this phase; Etsy is the price surface.
- Open item for launch day: Shopify's Stock Level (currently 6 units of Ambar at 86.00 CAD) and the Etsy listing quantities will coexist once the Direct Channel launches — channel stock-splitting must be decided then.
- Launch procedure: set `SHOP_ENABLED=true` in the production environment; no code change is expected.
