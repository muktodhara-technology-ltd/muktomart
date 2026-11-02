"use client";

import { usePathname } from "next/navigation";
import { StoreFooter } from "@/components/layout/store-footer";

export function SiteFooter() {
  const pathname = usePathname();
  const flush =
    pathname === "/" || pathname === "/login" || pathname === "/signup";

  if (pathname === "/account") return null;

  return (
    <div className={flush ? "mt-0" : "mt-10"}>
      <StoreFooter />
    </div>
  );
}
