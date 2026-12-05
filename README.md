# Nitro Energy Drink

Three full-screen scenes for a fictional energy drink, taken from the [3d Animation Energy Drink Website](https://www.figma.com/design/cD0AuCsGC0zrupvtxeeUzI/3d-Animation-Energy-Drink-Website-%E2%9A%A1--Community-) Figma file. They share one artboard. A single can is drawn on a canvas, and GSAP moves that canvas from scene to scene with the rest of the layout.

## Live at [nitro-energy-drink-psi.vercel.app](https://nitro-energy-drink-psi.vercel.app/).

Next.js 16.5, React 19.3, TypeScript 5, GSAP 3.15, Tailwind 4.3.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command         | What it does               |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Lint with ESLint           |

## Play

Click or Scroll the stage. Enter, Space, and Right Arrow do the same thing. The order is hero, heritage, line-up, then back to the hero.

Down Arrow moves forward and stops on the line-up. Up Arrow and Left Arrow move back and stop on the hero. One wheel flick, or a vertical swipe, moves a single screen. Further input waits until the transition is over.

Hero to heritage, and heritage to line-up, take 2.4 seconds. The return to the hero takes 2.2 seconds. On that return the line-up fades out where it stands, and the hero buttons fade in. If the visitor prefers reduced motion, the timeline jumps to the end.

## Screens

| Screen   | What you see                                                                 |
| -------- | ---------------------------------------------------------------------------- |
| Hero     | The NITRO wordmark, the can lying across it, copy, two buttons, social links |
| Heritage | A footballer photo, the can zoomed in, "Since 2002 producing"                |
| Line-up  | Five flavours. The green can is the one that travelled here                  |

The other four cans are static canvas copies of the same artwork, each shifted in hue.

`/` is the experience. Shop, About, Gallery, and Contact are ordinary pages under `src/app/(site)`, wrapped in `SiteFrame`. `App` renders nothing when the path is not `/`, so those pages do not mount the stage.

## Artboard

The desktop artboard is 1920×1098. The page scales it so the content, which ends at y = 1042, fits the window. Anything below that is background and may be cropped.

A viewport whose width divided by height is under `0.8` uses a 390×844 portrait artboard. Tablet landscape stays on the desktop artboard.

## Source

```
src/app                 routes, fonts, metadata, error and not-found
src/experience
  components/           one folder per component, file name matches the export
  sections/             hero, heritage, line-up
  hooks/                stage measurement and the GSAP timeline
  config/               artboard, poses, motion, nav
  data/                 products and social links
  lib/                  can composite, geometry, class names
  assets/               can textures and photos
```

`src/app/page.tsx` is a server component. It preloads the hero can textures, then mounts the experience through `ClientOnly`. The artboard is measured from the window, and a server render of that measurement would not match the first paint.

The can is redrawn on every animation frame on purpose. The label strip slides under the can silhouette, which is what reads as a spin. A cached bitmap would freeze it.

Sakana is the display face, loaded from `src/fonts/Sakana.ttf`, and it is licensed for personal use only. Outfit is the text face, weights 400, 500, and 800.

## Coding style

Match the files that are already there. The rules below are what those files do.

**Components and hooks are function declarations.** `export function Button`. `export function useStage`. Next.js pages, layouts, `error.tsx`, `not-found.tsx`, and `App` use `export default function`, because the framework reads the default export.

**Values and pure helpers are `const` arrows.** `advanceScreen`, `cn`, `placeStyle`, `PRODUCTS`. A helper takes data and returns data.

**`type`, never `interface`.** `src` has no `interface`. Props live in the same file as `type ButtonProps`. Domain shapes are the same, `type Place`, `type CanPose`, `type Product`. Pull types in with `import type`.

**Unions are closed.** `ScreenIndex` is `0 | 1 | 2`. `Variant` is `"desktop" | "mobile"`. Product ids are `'eng' | 'red' | 'green' | 'sky' | 'blue'`. `LayerId` and `NavHref` are derived from `as const` arrays, `(typeof LAYER_IDS)[number]`. A `switch` on a screen ends in `assertNever`, so a forgotten case fails the build.

**Figma numbers stay in `config` and `data`.** `stage.ts` holds the artboards. `screens.ts` holds poses and layer places, per variant, per screen. `motion.ts` holds `2.4`, `2.2`, and the cubic curve. `products.ts` holds flavour positions. Components read those values from there.

**Tailwind for chrome, style objects for the artboard.** Conditional classes go through `cn`. Positions from the file become `--x` and `--y`, or `left`, `top`, `width`, `height`, and `transform` from `geometry.ts`. The stage root sets `data-variant` and `data-screen`. Children switch with `group-data-[variant=mobile]:`.

**One colour, two faces.** `--color-nitro` is `#e0e600`, used as `bg-nitro` and `text-nitro`. Sakana is `font-display`. Outfit is `font-outfit`. Both are CSS variables set by `next/font` on `<html>`.

**Imports name the file.** Inside `src/experience`, paths are relative, `../../lib/cn`. Routes under `src/app` cross the boundary with the `@/` alias, `@/experience/data/products`. There is no barrel `index.ts`.

**Formatting.** Double quotes, semicolons, trailing commas on multiline calls, two-space indent. `strict` is on in `tsconfig.json`. Write double quotes. `stage.ts`, `motion.ts`, `products.ts`, and `geometry.ts` still use single quotes, and `Background.tsx` has one single-quoted import.

**GSAP owns the frames.** `useScreenTransitions` keeps the screen in a ref, builds one timeline, and calls `can.draw` from the animation callback. React state changes when the screen index changes. The ticker does the painting. `useStage` calls `setStage` only when `stageChanged` sees a difference. `useSettledPixelRatio` waits 160ms before a device-pixel-ratio change resizes a canvas.

**Guard, then the straight line.** A click whose target sits inside an `<a>` returns. A missing canvas returns. `measure` returns `null` when the viewport is empty. After the guard, the function assumes the value is there.

**The name carries the unit.** `PIXEL_RATIO_SETTLE_MS`, `WHEEL_LOCK_MS`, `WHEEL_THRESHOLD`, `SWIPE_THRESHOLD`, `MOBILE_MAX_ASPECT`. Comments are scarce. If a number needs a sentence, the constant name is the sentence.

**Lint is the Next.js preset, plus one override.** `npm run lint` runs ESLint 10 with `eslint-config-next` core web vitals and the TypeScript config. `@next/next/no-img-element` is off. Photos are `<img>` elements whose `src` is the `.src` of a static import.
