import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const headingStyle = style({ font: "title", fontWeight: "medium", color: "heading" });

interface CompactSectionProps {
  headingId: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}

export function CompactSection({ headingId, title, action, children }: CompactSectionProps) {
  const heading = <h2 id={headingId} className={headingStyle}>{title}</h2>;
  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-2">
      {action ? <div className="flex flex-wrap items-center justify-between gap-2">{heading}{action}</div> : heading}
      {children}
    </section>
  );
}
