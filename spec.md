# Tru End of Lease Cleaning Melbourne

## Current State
The site has pages for: Home, Services (overview), 7 service detail pages (End of Lease, Bond, Carpet, Kitchen, Bathroom, Window, Oven), About, and Contact. It uses React Router, react-helmet-async for SEO meta tags, and has branded images with alt text. The homepage has services grid, features, testimonials, and FAQ sections.

## Requested Changes (Diff)

### Add
- 15 suburb-specific landing pages under `/suburbs/<suburb-slug>` covering major Melbourne suburbs:
  1. South Yarra
  2. Richmond
  3. Fitzroy
  4. St Kilda
  5. Northcote
  6. Brunswick
  7. Carlton
  8. Prahran
  9. Toorak
  10. Hawthorn
  11. Box Hill
  12. Dandenong
  13. Frankston
  14. Footscray
  15. Docklands
- Each suburb page includes:
  - Unique `<Helmet>` with title tag (`End of Lease Cleaning <Suburb> | Tru End of Lease Cleaning Melbourne`), meta description (~155 chars), canonical URL, and google-site-verification meta tag
  - ~400 words of suburb-specific SEO content written in simple Australian English (readable by a 10-year-old)
  - A hero image with descriptive alt text referencing the suburb and end of lease cleaning
  - A "Why choose us in <Suburb>" section
  - A CTA button linking to /contact
  - Structured semantic HTML (h1, h2, h3, ul, p) for SEO
- A "Suburbs We Serve" section on the HomePage with links to every suburb page (grid of suburb cards), giving internal link equity from the homepage
- New suburb images generated for hero use on each page
- App.tsx routes for all 15 suburb pages under `/suburbs/:suburb`

### Modify
- HomePage.tsx: Add a "Melbourne Suburbs We Serve" section near the bottom, before the FAQ, with links to all 15 suburb pages as cards/grid
- App.tsx: Register all 15 suburb routes

### Remove
- Nothing removed

## Implementation Plan
1. Generate suburb hero images (1 shared image for suburb pages)
2. Create `src/frontend/src/pages/suburbs/` directory with one file per suburb page
3. Each suburb page: Helmet SEO tags, h1, hero image, 400-word content, CTA
4. Update App.tsx to import and register all suburb routes
5. Update HomePage.tsx to add suburbs grid section with links to all 15 pages
