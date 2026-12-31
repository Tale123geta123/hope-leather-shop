# HOPE Leather — Architecture

Static single-page marketing site (Vite + React + Tailwind, no database/server features).
Entry route `/` rendered by `client/src/pages/Home.tsx`; all copy, product data, social
links, and order-flow constants live at the top of that file so the owner can edit them
without touching layout code.

## Design direction (confirmed blueprint)
- **Movement:** Quiet-luxury artisan atelier — warm cream paper, soft shadows, arched
  imagery, generous whitespace.
- **Principles:** Calm premium feel; product photography leads; one clear action per section.
- **Colors:** Background `#F9F6F0`, accent `#5C3A21`, text `#1E1E1E` (user-supplied).
- **Type:** Playfair Display headings, Inter body.
- **Layout:** Asymmetric hero (copy left, arched photo right), offset featured cards,
  split About, dark-brown contact band.
- **Signature elements:** Arched (top-rounded) product photos, thin brown rules/eyebrow
  labels, stitched-border detail on cards.
- **Interaction:** Sticky nav with mobile menu, scroll-reveal, order modal that composes
  an email order to hello@hopeleather.com (no backend on this static plan).
- **Voice:** Warm, confident, simple. E.g. "Timeless Style. Everyday Hope." / "Order via DM".
- **Wordmark:** HOPE in Playfair with "LEATHER" letterspaced beneath.
- **Signature color:** Rich leather brown `#5C3A21`.

## Assets
User-supplied Pinterest photos downloaded to `client/public/images/photo1–4.jpg`:
hero = photo1 (brown tote), Classic Tote = photo2, Daily Crossbody = photo4,
Evening Clutch = photo3. Photo1 also reused in About collage.

## Update — 2027-01-01
- New sections in Home.tsx: craft detail strip (photo5–photo8) under hero, specs lists on product cards + order dialog, #reviews testimonials, #service delivery/returns/care + care guide. Nav extended. Footer adds Concept / Portfolio Showcase badge.
- Assets: photo5 = two-tone brown bag in hand (Daily Crossbody + detail), photo6 = taupe pebbled tote in hand (Classic Tote + hero), photo7 = tan leather/zip close-up (detail + About), photo8 = burgundy interior close-up (detail + About). photo1 = Evening Clutch. Old photo2/photo3/photo4 retained on disk but no longer used on the page (brand text/watermarks).
