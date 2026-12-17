import type { ElementType, ReactNode } from "react";

/** Bölüm içi alt başlık: büyük, yarı kalın, parlak. Yanında isteğe bağlı mono numara. */
export function Subhead({
  children,
  index,
  as: Tag = "h3",
  className = "",
}: {
  children: ReactNode;
  index?: string;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={`subhead flex items-baseline gap-3 ${className}`}>
      {index && (
        <span aria-hidden className="subhead-index">
          {index}
        </span>
      )}
      <span>{children}</span>
    </Tag>
  );
}
