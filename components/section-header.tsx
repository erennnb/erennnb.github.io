import { sectionIndex, sectionTotal, type SectionId } from "@/lib/sections";

/** Bölüm başlığı satırı: numara hücresi + başlık hücresi + not hücresi. */
export function SectionHeader({ id, title, aside }: { id: SectionId; title: string; aside?: string }) {
  return (
    <div className="cells grid-cols-[4.5rem_1fr] border-y border-line md:grid-cols-[10rem_1fr_auto]">
      <p className="label pad flex items-start text-fg-2">
        <span className="text-fg">{sectionIndex(id)}</span>
        <span className="text-muted">&nbsp;/&nbsp;{sectionTotal}</span>
      </p>
      <h2 id={`${id}-title`} className="pad text-title font-medium text-fg">
        {title}
      </h2>
      {aside && <p className="label label-strong pad hidden items-end md:flex">{aside}</p>}
    </div>
  );
}
