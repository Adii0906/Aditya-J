# Aditya J. — Portfolio

A personal portfolio with an animated shader background, dark and light themes, and all content kept in one place (`src/data`).

**Stack:** Next.js 15 · TypeScript · Tailwind CSS v4 · Motion · @shadergradient/react

## Getting started

```bash
npm install
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```

> React is pinned to `~19.1` because `@react-three/fiber` 9 (used by ShaderGradient) supports React `<19.3`.

## Before you deploy

List every remaining placeholder in `src/data`:

```bash
npm run check:todo
```

Nothing in the data files is invented, so each TODO needs real information.

| File | What to add |
|---|---|
| `public/resume.pdf` | Your resume (see below) |
| `public/aditya.jpg` | Your photo, then set `site.portrait.src = '/aditya.jpg'` in `src/data/site.ts` |
| `src/data/site.ts` | `email` |
| `src/data/projects.ts` | Repo and demo URLs, years, images, full errbase details |
| `src/data/achievements.ts` | Hackathon win name, store and PyPI links |
| `src/data/openSource.ts` | Commit and contribution counts, repo names and URLs |
| `src/data/building.ts` | Confirm DevStreak and add its repo link |

**Resume:** the buttons in the nav, hero and mobile menu switch on automatically at build time. Until then they read "Resume soon". You can also set an external URL in `site.links.resume`.

**Links:** anything set to `null` is hidden automatically (Resume buttons, Email button, project links).

**Project images:** add `public/projects/<slug>.webp`, about 1600×1000 and under 300 KB. A typographic placeholder is shown until then.

## Project structure

```
src/
├── app/                layout, page, globals.css, providers (MotionConfig)
├── components/
│   ├── Background/     ShaderGradient layer, CSS fallback, error boundary
│   ├── Navbar/  Hero/ (with Portrait)  About/  Projects/  Toolkit/
│   ├── Achievements/  OpenSource/  CurrentlyBuilding/  WhyMe/
│   ├── Contact/  Footer/
│   └── ui/             ScrambleText, GlitchText, RevealText, SectionLabel,
│                       Section, Cursor, ActionLink, ResumeLink, ThemeToggle
├── data/               all content
├── hooks/              reduced motion, media query, page visibility, active section
└── lib/
```

## Background

ShaderGradient is the only WebGL on the page and loads client-side once the browser is idle.

- **Performance:** `pixelDensity` is 1 on desktop and 0.6 on mobile and touch devices.
- **Speed:** set by `SHADER_SPEED` in `Background.tsx` (0.04 dark, 0.03 light). Use `0` for a still frame.
- **Light mode:** the same shader with a muted red palette (`LIGHT_PALETTE` in `ShaderLayer.tsx`) under a heavier overlay.
- **Motion:** animation stops when the tab is hidden or the OS requests reduced motion.
- **Fallback:** a static CSS gradient in the same palette sits underneath. If WebGL is missing or the shader throws (for example, the environment HDR from the ShaderGradient CDN is blocked), an error boundary removes the shader and the page keeps working.

## Theming

Dark is the default. The toggle saves your choice in `localStorage`, and an inline head script applies it before first paint to prevent a flash. All colors are CSS variables in `globals.css`: `:root` for dark, `[data-theme='light']` for light.

## Customization

| To change | Edit |
|---|---|
| Section label separator | `LABEL_SEPARATOR` in `src/components/ui/SectionLabel/SectionLabel.tsx` |
| Overlay strength | `bg-black/45` in `src/components/Background/Background.tsx` |
| Colors and fonts | `@theme` in `src/app/globals.css` |
