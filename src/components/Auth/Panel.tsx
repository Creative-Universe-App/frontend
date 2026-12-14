import type { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  labelledBy: string;
  className?: string;
  wrapped?: boolean;
};

const width = "mx-auto w-full max-w-[400px]";
const padding = "py-4 sm:py-6";

export default function Panel({ children, labelledBy, className = "", wrapped = false }: PanelProps) {
  const sectionClassName = `${wrapped ? "w-full shrink-0" : width} ${padding} ${className}`.trim();
  const section = (
    <section
      aria-labelledby={labelledBy}
      className={sectionClassName}
    >
      {children}
    </section>
  );

  if (!wrapped) return section;

  return (
    <div className={`${width} flex min-w-0 flex-col gap-5`}>
      {section}
    </div>
  );
}
