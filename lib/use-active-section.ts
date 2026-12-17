"use client";

import { useEffect, useState } from "react";

/** Ekranın üst kısmına en yakın görünen bölümün id'sini döndürür. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        }
        const first = els.find((el) => visible.has(el.id));
        setActive(first ? first.id : null);
      },
      // Görüş alanının üst %40'lık bandı "aktif" sayılır
      { rootMargin: "-20% 0px -60% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
