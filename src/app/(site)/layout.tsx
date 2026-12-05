import { SiteFrame } from "@/experience/components/SiteFrame/SiteFrame";
import type { ReactNode } from "react";

type SiteLayoutProps = {
  children: ReactNode;
};

export default function SiteLayout({ children }: SiteLayoutProps) {
  return <SiteFrame>{children}</SiteFrame>;
}
