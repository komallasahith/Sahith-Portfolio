# Sahith Komalla - Portfolio

Personal portfolio site for Sahith Komalla, a software developer and AI & ML undergraduate. It shows his work, skills, experience, certificates and contact details, plus a small built-in assistant called BBot.

Live site: https://sahithkomalla-portfolio.vercel.app/

## Tech stack

- React 18 with TypeScript and Vite 6
- Tailwind CSS v4
- GSAP with ScrollTrigger for scroll animations
- Lenis for smooth scrolling
- OGL (WebGL) for the button highlight effect
- Lucide and React Icons for icons
- Deployed on Vercel

## Getting started

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 in a browser.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run the TypeScript check only |
| `npm run build` | Type check and build for production into `dist/` |

To preview the production build, run `npm run build` and then `npm run preview` (or serve `dist/` with any static server).

## Project structure

```
public/                 Static files: resume, certificates, share image, robots, sitemap
src/
  app/
    App.tsx             Page layout and smooth scroll setup
    components/         One file per page section and widget
    utils/
      lenis.ts          Smooth scroll helpers
      motion.ts         Reduced motion helpers
  styles/               Tailwind, theme and global styles
index.html              HTML head: title, meta tags, share image, fonts
```

## Accessibility

The site respects the system "reduce motion" setting, supports keyboard use for the robot, the project popup and the BBot chat, and keeps text contrast readable.

## Notes

- The project previews in the Projects section are simulated demos with sample data.
- BBot answers from a fixed set of prepared answers; it does not call an AI service.

## Contact

- Email: komallasahith@gmail.com
- GitHub: https://github.com/komallasahith
- LinkedIn: https://www.linkedin.com/in/sahithkomalla
