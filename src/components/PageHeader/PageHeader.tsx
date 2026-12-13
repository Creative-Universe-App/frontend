import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const heading = style({ font: "heading-xl", color: "neutral" });

export interface PageHeaderProps {
  title: string;
  lang?: string;
  headingId?: string;
  className?: string;
  headingClassName?: string;
  children?: ReactNode;
}

export function PageHeader({ title, lang, headingId, className, headingClassName = heading, children }: PageHeaderProps) {
  return (
    <header className={className}>
      <h1 id={headingId} className={headingClassName} lang={lang}>{title}</h1>
      {children}
    </header>
  );
}
