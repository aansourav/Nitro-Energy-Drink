import type { Metadata, Viewport } from "next";
import { outfit, sakana } from "./fonts";
import "./globals.css";

const title = "Nitro Energy Drink";
const description = "Nitro energy drink — zero sugar, high intensity.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Nitro",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sakana.variable} ${outfit.variable} h-full`}>
      <body className="h-full overflow-hidden bg-black text-white">
        {children}
      </body>
    </html>
  );
}
