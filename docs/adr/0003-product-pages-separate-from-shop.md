# Product Pages separate from the gated shop

During the Transition the site needs indexable pages for each Product, but the shop pages (`/shop/[handle]`) belong to the Direct Channel and stay gated by ADR-0002. We add Product Pages that tell the Product's story and hand buyers to its Etsy listing, instead of opening the shop pages early with their buying controls removed.

## Considered Options

- **Separate Product Pages (chosen)**: work without Shopify, need no price or stock, and leave the shop code untouched for launch day.
- **Open `/shop/[handle]` with buying disabled**: one set of pages, but it couples search visibility to Shopify data and to the flag that protects the launch.
- **Keep everything on the Landing Page**: least work, but one page has to rank for every search.

## Consequences

- Product Pages show no price, because Etsy is the price surface. Google will therefore not show price details beside them.
- When the Direct Channel launches, each Product will have two pages. Decide then which one is canonical, and redirect the other.
