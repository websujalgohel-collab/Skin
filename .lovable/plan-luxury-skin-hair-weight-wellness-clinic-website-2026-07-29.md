# Luxury Skin, Hair, Weight & Wellness Clinic Website

A premium multi-page marketing site focused purely on showcasing services and capturing enquiries. No login, no dashboard, no payments, no cart, no patient portal.

## Pages (each its own URL, own SEO metadata)

- `/` Home — full-screen hero, services preview, about strip, stats counters, testimonials, FAQ teaser, contact CTA
- `/about` — mission, vision, why choose us, experience/patient highlights, gallery
- `/services` — all four categories with full treatment lists
- `/treatments` — detailed treatment breakdown with filters by category
- `/doctors` — premium doctor profile cards
- `/testimonials` — review-style cards with star ratings and animated slider
- `/faq` — animated accordion
- `/blog` — modern blog cards with featured images (static content)
- `/blog/$slug` — article page
- `/contact` — enquiry form, map embed, address, phone, email, hours
- `/privacy` and `/terms` — linked from footer

## Global elements

- Sticky glass header: logo, nav menu, animated theme switcher, "Book Appointment" button; blurs and shrinks on scroll; full-screen mobile menu
- Floating action buttons on every page: WhatsApp, Call, Back to Top
- Footer: quick links, services, contact, legal, social icons
- Premium page-load animation and smooth page transitions

## Theme

Light and dark mode with the given palette (primary #2563EB, secondary #0EA5E9, accent #06B6D4, light #FFFFFF, dark #0F172A, text #111827 / #F8FAFC). Animated sun/moon toggle, choice saved in localStorage, no flash on first paint, smooth color transitions.

## Typography

Poppins for headings, Inter for body, loaded via font links in the root route. Large display headings, generous whitespace, clear hierarchy.

## Motion

Framer Motion drives the experience: fade-up/fade-in on scroll, staggered card reveals, scale and slide entrances, floating shapes, animated gradients, parallax hero layers, image reveal masks, hover lift and glow on cards, button ripple, animated counters, glassmorphism with blur. Motion respects `prefers-reduced-motion`.

## Forms

Contact/enquiry form (Name, Phone, Email, Service, Message) with client-side validation and an inline success state. Since there is no backend, submissions are routed to WhatsApp with a prefilled message plus an email fallback link — confirm if you'd prefer this or a stored-in-Cloud enquiry list instead.

## Imagery

AI-generated premium imagery: hero doctor/lifestyle visuals, glowing-skin and healthy-hair models, clinic interiors for the masonry gallery, doctor portraits, blog covers.

## Technical notes

- The project runs on TanStack Start (React 19 + Vite + TypeScript), not Next.js — same React/TypeScript/Tailwind/Framer Motion stack, file-based routing under `src/routes/`. GSAP is skipped in favour of Framer Motion + CSS scroll animations to keep the bundle light; Lottie added only where a vector animation genuinely helps.
- Design tokens (colors, gradients, glass surfaces, shadows, radii) defined in `src/styles.css` under `@theme inline`; no hardcoded color classes in components.
- Reusable components under `src/components/` (layout, sections, ui) with shared data files for services, doctors, FAQs, testimonials, and blog posts.
- SEO: unique title/description/OG/Twitter tags per route, semantic headings, alt text, lazy-loaded images, JSON-LD for MedicalClinic on home and contact.
- Responsive from 360px up; accessible focus states, labels, and keyboard-navigable accordion/slider/menu.

## Content placeholders

Clinic name, address, phone, WhatsApp number, email, hours, doctor names and Google Maps location will use realistic placeholders you can replace — send the real details any time and they'll be swapped in.
