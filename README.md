# Nitro Energy Drink

Animated landing page for the [3d Animation Energy Drink Website](https://www.figma.com/design/cD0AuCsGC0zrupvtxeeUzI/3d-Animation-Energy-Drink-Website-%E2%9A%A1--Community-) design. Three full-screen scenes share one artboard, and a composited can spins and travels between them.

**Stack:** Next.js · React 19 · TypeScript · GSAP · CSS Modules

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Lint the project           |

## Screens

| Screen   | Content                                                              |
| -------- | -------------------------------------------------------------------- |
| Hero     | Giant "NITRO" wordmark, the can lying across it, copy, CTAs, socials |
| Heritage | Footballer photo, the can zoomed in, "SINCE 2002 PRODUCING"          |
| Line-up  | Five flavours on pedestals; the green can is featured                |

Click anywhere, or press Enter, Space, or Right Arrow, to go to the next screen: 1 → 2 → 3 → 1. Input is ignored while a transition is running. From the line-up back to the hero, the line-up dissolves in place and the hero buttons fade in.

Viewports narrower than a 4:5 aspect use a portrait layout. Wider viewports, including tablet landscape, scale the 1920×1098 desktop artboard to fit.
