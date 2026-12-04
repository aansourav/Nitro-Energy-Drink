# Nitro

Three full-screen scenes for a fictional energy drink, taken from the [3d Animation Energy Drink Website](https://www.figma.com/design/cD0AuCsGC0zrupvtxeeUzI/3d-Animation-Energy-Drink-Website-%E2%9A%A1--Community-) Figma file. They share one artboard. A single can is composited on a canvas, and GSAP moves that canvas from scene to scene with the rest of the layout.

Next.js 16, React 19, TypeScript, GSAP, Tailwind 4.

## Live: [3d-energy-drink.vercel.app](https://3d-energy-drink.vercel.app/)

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
| `npm run lint`  | Lint the project           |

## Controls

Click anywhere. Enter, Space, and Right Arrow do the same thing. The order is hero, heritage, line-up, then back to the hero.

Down Arrow moves forward and stops on the line-up. Up Arrow and Left Arrow move back and stop on the hero. One wheel flick, or a vertical swipe, moves a single screen. Further input waits until the transition is over.

Hero to heritage, and heritage to line-up, take 2.4 seconds. The return to the hero takes 2.2 seconds. On that return the line-up fades out where it stands, and the hero buttons fade in. If the visitor prefers reduced motion, the transition jumps to the end.

## Screens

| Screen   | What you see                                                                 |
| -------- | ---------------------------------------------------------------------------- |
| Hero     | The NITRO wordmark, the can lying across it, copy, two buttons, social links |
| Heritage | A footballer photo, the can zoomed in, "Since 2002 producing"                |
| Line-up  | Five flavours. The green can is the one that travelled here                  |

The other four cans are static canvas copies of the same artwork, each shifted in hue.

## Layout

The desktop artboard is 1920×1098. The page scales it so the content, which ends at y = 1042, fits the window. Anything below that is background and may be cropped.

A viewport narrower than 4:5 uses a 390×844 portrait artboard. The cutoff in code is a width-to-height ratio of 0.8. Tablet landscape stays on the desktop artboard.

## Code

`src/app` is the route, the fonts, and the metadata. `src/experience` is the page. Screen coordinates live in `src/experience/config`. The can composite is `src/experience/lib/canRenderer.ts`. `useScreenTransitions` runs the GSAP timeline and paints the can from the animation callback, so React does not re-render every frame.

The page renders on the client. The artboard is measured from the window, and a server render of that measurement would not match the first paint.

The can is redrawn on every animation frame on purpose. The label strip slides under the can silhouette, which is what reads as a spin. A cached bitmap would freeze it.

Sakana is the display face, loaded from `src/fonts/Sakana.ttf`, and it is licensed for personal use only. Outfit is the text face.
