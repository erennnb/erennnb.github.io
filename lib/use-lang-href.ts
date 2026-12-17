"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";

/** Bulunulan sayfanın diğer dildeki adresi: /tr/work/k2/ → /en/work/k2/ */
export function useLangHref(target: Locale) {
  const pathname = usePathname() ?? "/";
  const parts = pathname.split("/");
  if (parts[1] === "tr" || parts[1] === "en") parts[1] = target;
  else return `/${target}/`;
  // Yazılar tek dilde olduğu için bir yazıdan diğer dile geçince not listesine git
  if (parts[2] === "notes" && parts[3]) return `/${target}/notes/`;
  const path = parts.join("/");
  return path.endsWith("/") ? path : `${path}/`;
}
