# Redesign plan

Agreed December 2026. All work happens on `new-design`; nothing goes live without the owner's approval.

## Look
- Starting point: Hallmark's Atelier theme (light paper, framed prints, hairlines, generous space), in the brand's own colours and typeface.
- Colours: forest `#2c3c14`, wood `#634727`, gold `#d8bb7c`, pale `#bdbcb2`, muted `#a69880`, lime `#d3ea94`. Forest is the text colour. Gold and lime are never text on paper; lime belongs on forest.
- Typeface: Onest throughout.

## Motion (GSAP only; Framer Motion is removed once the old sections are gone)
1. Logo reveal: "ntv" in the Emblem opens into "nativa", then docks into the menu on scroll. Once per session.
2. A thread that draws itself down the page to two swing tags (mustard for Ambar, fuchsia for Frida) that switch between the bags.
3. "How it's made", held in place while the steps change.

Lighter on phones; off for reduced motion.

## Landing Page order
First screen, the bags, how it's made, Doña Angélica, bags being worn, reviews, questions, closing link to Etsy and Instagram.

## Content rules
- Doña Angélica, Master Artisan, from Cali, Colombia.
- Durability wording: light to moderate use.
- No prices on the site (ADR-0002, ADR-0003).
- Real photographs lead; AI images only as mood pictures.
- Reviews stay out until the owner confirms where each buyer got their bag. The Etsy shop had no sales or reviews on 30 December 2026, so none may be labelled an Etsy review. No job titles or scores.
- Owner confirmed (31 December 2026): the bags are crocheted, not woven; Doña Angélica makes every one; the craft is a family heritage; she says making them makes her happy.
- Owner confirmed: made without machines, plant dyes, tagua beads, gold plating.

### Reviews on hold
- Silvia D.: "Great handbag, spacious, stylish and well-made. It fits all my personal belongs and it's easy to carry. I will definitely recommend it."
- Veronica R.: "I've been looking for a handbag like this for years. The quality is exceptional and the design is unique."
- Jenny A.: "The details are impeccable. It's clear that a lot of thought and care went into the design."

## Making steps
Both bags are fique (owner confirmed Frida on 30 December 2026; her Etsy listing still said iraca palm then).

- Shared: cut leaves and extract fibre, wash and dry, spin, dye, crochet.
- Ambar finish: beads, gold accent and tassel.
- Frida finish: beads, cotton lining and gold accent.

## SEO
Canada first, then the US, in English. Product Pages for each bag plus one artisan and materials page, titles and descriptions, product and brand data, sitemap, robots, sharing images, smaller photos, Search Console, visitor stats. The domain is set once in `lib/site.ts`, since it may change.

## Order of work
- [x] First screen, logo reveal, menu, favicon
- [x] The two bags: thread, swing tags, prints that trade places
- [x] How it's made (steps still to be confirmed with Doña Angélica before launch)
- [x] Doña Angélica (her own words to be added when they arrive)
- [x] Bags being worn, questions, closing and footer; Framer Motion removed
- [ ] Reviews on the Landing Page (waiting on where each buyer got their bag)
- [x] Product Pages for Ambar and Frida (sizes, shipping times and larger photos still to come)
- [x] Artisan and materials page; "woven" changed to "crocheted" across the site
- [ ] SEO and measuring
