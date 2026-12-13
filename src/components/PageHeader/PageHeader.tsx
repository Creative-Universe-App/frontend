import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const heading = style({ font: "heading-xl", color: "neutral" });

export interface PageHeaderProps {
  title: string;
  lang?: string;
}

export function PageHeader({ title, lang }: PageHeaderProps) {
  return (
    <header>
      <h1 className={heading} lang={lang}>{title}</h1>
    </header>
  );
}
