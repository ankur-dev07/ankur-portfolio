# Ankur — 3D Cinematic Portfolio

A premium, cinematic 3D animated portfolio built with Next.js, React Three Fiber, GSAP, Framer Motion and Lenis smooth scroll.

## IMPORTANT — Read before running

This project **needs a computer (Windows/Mac/Linux laptop or desktop) with Node.js installed**. It is too heavy to run inside Termux on a phone. Rendering 3D scenes with bloom/post-processing needs a real GPU and a proper build toolchain.

## Setup

1. Install [Node.js](https://nodejs.org) version 18 or higher (LTS recommended).
2. Open a terminal in this project folder.
3. Install dependencies:

   ```
   npm install
   ```

4. Run the development server:

   ```
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx       -> root layout, fonts, metadata (SEO)
    page.tsx          -> assembles all sections
    globals.css       -> global styles, glass utilities
  components/
    3d/               -> React Three Fiber scene (particles, rings, starfield)
    sections/         -> Hero, About, Skills, Projects, Experience, Services,
                          Testimonials, Contact, Footer, Navbar
    ui/               -> CustomCursor, LoadingScreen, ScrollProgress,
                          MagneticButton, ThemeToggle
    SmoothScrollProvider.tsx -> Lenis + GSAP ScrollTrigger sync
```

## What to personalize

- `src/components/sections/Hero.tsx` — headline text
- `src/components/sections/About.tsx` — your story, stats
- `src/components/sections/Projects.tsx` — your real projects (PROJECTS array)
- `src/components/sections/Experience.tsx` — your timeline (TIMELINE array)
- `src/components/sections/Contact.tsx` — hook the form up to a real email
  service (e.g. Resend, Formspree, EmailJS) — right now it only shows a
  "sent" state locally and does not actually send email.
- `src/components/sections/Footer.tsx` — real social links

## Known limitations / what you should verify yourself

- I was not able to run `npm install` or a production build in this
  environment (no network access here), so this has been written carefully
  but **not test-compiled**. Some minor TypeScript strictness issues are
  possible on first run — if you hit an error, paste it back to me and I'll
  fix it immediately.
- The contact form currently does not send real emails — it needs a backend
  or a service like Resend/Formspree wired in.
- Performance on low-end devices: the particle count and bloom quality can
  be turned down in `src/components/3d/ParticleCore.tsx` and
  `src/components/3d/HeroScene.tsx` if frame rate drops.
