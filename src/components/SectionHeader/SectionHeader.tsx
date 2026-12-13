import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./SectionHeader.module.css";

const headingStyle = style({ font: "heading", color: "neutral" });
const descriptionStyle = style({ font: "body", color: "neutral" });

export interface SectionHeaderProps {
  title: string;
  headingId?: string;
  description?: ReactNode;
  action?: ReactNode;
}

export function SectionHeader({ title, headingId, description, action }: SectionHeaderProps) {
  return (
    <div>
      <h2 id={headingId} className={`${headingStyle} ${css.heading}`}>{title}</h2>
      {(description != null || action != null) && <div className={css.intro}>
        {description != null && <p className={descriptionStyle}>{description}</p>}
        {action != null && <div className={css.action}>{action}</div>}
      </div>}
    </div>
  );
}
