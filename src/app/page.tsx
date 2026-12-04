import baseUrl from "@/experience/assets/can/can-base.png";
import labelUrl from "@/experience/assets/can/can-label.jpg";
import shadowUrl from "@/experience/assets/can/can-shadow-hero.png";
import { ClientOnly } from "./client";

const HERO_CAN_TEXTURES = [baseUrl, labelUrl, shadowUrl];

export default function Home() {
  return (
    <>
      {HERO_CAN_TEXTURES.map((asset) => (
        <link
          key={asset.src}
          rel="preload"
          as="image"
          href={asset.src}
          fetchPriority="high"
        />
      ))}
      <ClientOnly />
    </>
  );
}
