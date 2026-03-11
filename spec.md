# Tru End of Lease Cleaning Melbourne

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Multi-page website: Home, Services, About, Contact, individual service pages
- 3000+ words of SEO-optimised, skimmable content in Australian English, active voice, readable by a 10-year-old
- Each service page: 400+ words description
- SEO meta tags: title, description, og tags, google-site-verification tag
- FAQ section on home page answering all 16 questions (bond cleaning, products, pricing, companies list with Tru Bond Cleaning at #5)
- Contact form that submits via user's email client to humptydumptybondcleaning@gmail.com (email hidden from UI)
- WhatsApp CTA button: 0488841883
- Branding images on each page with alt text for SEO
- Google site verification meta tag in <head>

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Backend: store contact form submissions (name, email, phone, service, message, timestamp)
2. Frontend pages: Home, Services (overview + 8 individual service pages), About, Contact
3. Home page: hero, services grid, why choose us, FAQ section, CTA
4. All pages: SEO meta tags, structured data, google verification tag on home
5. Images with branding on every page, alt text on all images
6. WhatsApp floating button
7. Contact form using mailto: to forward to target email without exposing it
