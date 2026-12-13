import type { ReactNode, Ref } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const heading = style({ font: "heading-xl", color: "neutral" });

export interface PageHeaderProps {
  title: string;
  lang?: string;
  headingId?: string;
  className?: string;
  headingClassName?: string;
  children?: ReactNode;
  headingRef?: Ref<HTMLHeadingElement>;
  headingTabIndex?: number;
  headingRowClassName?: string;
  action?: ReactNode;
}

export function PageHeader({ title, lang, headingId, className, headingClassName = heading, children, headingRef, headingTabIndex, headingRowClassName, action }: PageHeaderProps) {
  const titleElement = <h1 id={headingId} ref={headingRef} tabIndex={headingTabIndex} className={headingClassName} lang={lang}>{title}</h1>;
  return (
    <header className={className}>
      {action != null || headingRowClassName ? <div className={headingRowClassName}>{titleElement}{action}</div> : titleElement}
      {children}
    </header>
  );
}
