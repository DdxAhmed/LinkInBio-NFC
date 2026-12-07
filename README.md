# DdxAhmed — Personal Links

A minimal dark-luxury personal Link-in-Bio web application built for **DdxAhmed** (`@ddxahmed.dev`) with React, Vite, TypeScript, Tailwind CSS v4, and Motion.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** Motion for React (`motion/react`) with full `prefers-reduced-motion` support
- **Icons:** `react-icons` (official social media brand icons) & `lucide-react` (interface icons)

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production bundle
npm run preview
```

## Centralized Configuration

All personal content and social URLs live in two data files — no component edits are required to update links or bio details:

- `src/data/socialLinks.ts` — Edit your YouTube, Instagram, TikTok, LinkedIn, Facebook, and Email URLs and descriptions (with optional GitHub/Telegram templates ready to uncomment).
- `src/data/profile.ts` — Edit your display name, username, avatar image path, status badge, intro, disciplines, About tags, and Currently Exploring topics.

## Project Structure

```text
src/
  assets/images/
    ddxahmed-avatar.svg
  components/
    About.tsx
    Background.tsx
    CurrentlyExploring.tsx
    Footer.tsx
    Profile.tsx
    SectionHeading.tsx
    SocialLink.tsx
    SocialLinks.tsx
  data/
    profile.ts
    socialLinks.ts
  hooks/
    useReducedMotion.ts
  App.tsx
  index.css
  main.tsx
```
