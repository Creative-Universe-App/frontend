import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const headingStyle = style({ font: "title", fontWeight: "medium", color: "heading" });

interface CompactSectionProps {
  headingId: string;
  title: string;
  children: ReactNode;
}

export function CompactSection({ headingId, title, children }: CompactSectionProps) {
  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-2">
      <h2 id={headingId} className={headingStyle}>{title}</h2>
      {children}
    </section>
  );
}
