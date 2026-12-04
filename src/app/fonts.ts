import localFont from "next/font/local";
import { Outfit } from "next/font/google";

export const sakana = localFont({
  src: "../fonts/Sakana.ttf",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-sakana-face",
});

export const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  display: "swap",
  variable: "--font-outfit-face",
});
