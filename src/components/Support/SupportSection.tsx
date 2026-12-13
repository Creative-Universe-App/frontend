import { useId, type ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import css from "./SupportSection.module.css";

interface SupportSectionProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function SupportSection({ title, description, action, children }: SupportSectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={css.section}>
      <SectionHeader title={title} headingId={headingId} description={description} action={action} />
      {children}
    </section>
  );
}
