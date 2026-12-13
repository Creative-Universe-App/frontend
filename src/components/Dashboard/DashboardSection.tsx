import { useId, type ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import css from "./DashboardSection.module.css";

interface DashboardSectionProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function DashboardSection({ title, description, action, children }: DashboardSectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={css.section}>
      <SectionHeader title={title} headingId={headingId} description={description} action={action} />
      {children}
    </section>
  );
}
