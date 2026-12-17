/** Bölüm başlığı satırı: numara hücresi + başlık hücresi + not hücresi. */
export function SectionHeader({
  index,
  total = "06",
  title,
  id,
  aside,
}: {
  index: string;
  total?: string;
  title: string;
  id: string;
  aside?: string;
}) {
  return (
    <div className="cells grid-cols-[4.5rem_1fr] border-y border-line md:grid-cols-[10rem_1fr_auto]">
      <p className="label pad flex items-start text-fg-2">
        <span className="text-fg">{index}</span>
        <span className="text-muted">&nbsp;/&nbsp;{total}</span>
      </p>
      <h2 id={`${id}-title`} className="pad text-title font-medium text-fg">
        {title}
      </h2>
      {aside && <p className="label pad hidden items-end text-fg-2 md:flex">{aside}</p>}
    </div>
  );
}
