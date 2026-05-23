# Harsh Waghmare — Portfolio

A futuristic, single-page portfolio for **Harsh Waghmare** — B.Tech CSE-IT student at Ajinkya D. Y. Patil University, Pune.

## Vibe

Deep-space background, animated 3D torus knot + particle field, glassmorphism cards, neon gradients, custom cursor, scanline overlay, glitch text, and smooth scroll reveals.

## Tech

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom theme + keyframes)
- **Framer Motion** (entrance & hover motion)
- **Three.js** via `@react-three/fiber` + `@react-three/drei` (3D background)

## Sections

1. **Hero** — animated gradient name, glitch effect, typewriter tagline
2. **About** — who I am, what I'm doing
3. **Stack & Skills** — animated proficiency bars + specialties + marquee
4. **Hobbies** — coding, football, drawing, entrepreneurship, content creation
5. **Contact** — terminal-styled card with social links

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy

Push this repo to GitHub and import it on [Vercel](https://vercel.com/new) — it deploys with zero config.

## Customize

- **Personal info / links** → `components/Contact.tsx`
- **Hero phrases** → `components/Hero.tsx`
- **Skill levels** → `components/Stack.tsx`
- **Hobby copy** → `components/Hobbies.tsx`
- **Colors / motion** → `tailwind.config.ts` and `app/globals.css`
