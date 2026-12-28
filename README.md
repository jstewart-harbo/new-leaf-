# New Leaf Community Initiative Inc. Website

A calm, zero-dependency static website built for **New Leaf Community Initiative Inc.** (Phoenix, AZ · ACC Business ID `25076880`).

## Previewing Locally

Open [index.html](index.html) directly in any modern browser — no build step or package installation is required.

## What's Included

- **`index.html`** — Full 6-section flow with bespoke editorial artwork, the **"1 in 8" room perspective**, an **interactive 168-hour week timeline** (with guided walkthrough), video embed slot, Harbor introduction, December 10, 2026 Amendment pillars & ledger (including pending IRS Form 1023-EZ status), quiet compassion gesture, share control, and discreet 988 Lifeline footer.
- **`article.html`** — Standalone companion reading page for *The 167-Hour Therapy Gap* with drop-cap editorial typography, verified SAMHSA/NIMH/WHO data bars (including WHO's ~2% median national health budget spending), and primary source links.
- **`styles.css`** — Soft off-white, muted sage green, and slate blue palette with reading progress hairline, responsive layout, and reduced-motion support.
- **`script.js`** — Interactive 168-hour grid, guided weekly walkthrough, reading progress bar, scroll reveals, quiet compassion gesture, clipboard/native share, and automatic MP4 fallback.
- **`assets/`** — Bespoke artwork + video drop-in folder:
  - `new-leaf-motif.jpg` — Sage and slate botanical watercolor background blended softly into the opening section.
  - `therapy-gap-poster.jpg` — Calm dawn horizon oil-wash poster for *The 167-Hour Therapy Gap* video player and companion essay.

## Finishing Touches When Ready

1. **Embed *The 167-Hour Therapy Gap* video**  
   Place your video file at:
   `assets/167-hour-therapy-gap.mp4`  
   Once present, the embedded player plays it directly (using `therapy-gap-poster.jpg` as its poster frame) and the temporary film-frame overlay hides automatically.

2. **Expand or replace the companion essay**  
   Open `article.html` to swap in John's full published essay, or point the link in `index.html` directly to an external essay URL.

3. **Update IRS 501(c)(3) status after January 7, 2027**  
   Currently reflects the exact pending status across `index.html` and `article.html`: *IRS Form 1023-EZ filed Dec. 7, 2026 (determination expected around Jan. 7, 2027)*. Once approved, update `.about-ledger` and `.footer-meta` in `index.html` and `.footer-meta` in `article.html`.

## Verified Sources Cited

- **U.S. (SAMHSA / NIMH NSDUH):** 58.7 million adults (22.8%) in 2023 (12.8M serious thoughts of suicide; 20.4M co-occurring SUD); 61.5 million (23.4%) in 2024 (~14.6M SMI).
- **Global (WHO):** Over 1 billion people (more than 1 in 8) living with a mental health disorder; median government mental health spending averages roughly 2% of national health budgets.

## Deploying

Because it is plain HTML, CSS, and JavaScript, you can upload this folder directly to Cloudflare Pages, Netlify, GitHub Pages, or any static web host.
