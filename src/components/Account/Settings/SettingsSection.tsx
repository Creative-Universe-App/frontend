import { useId, type ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import css from "./SettingsSection.module.css";

interface SettingsSectionProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function SettingsSection({ title, description, action, children }: SettingsSectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={css.section}>
      <SectionHeader title={title} headingId={headingId} description={description} action={action} />
      {children}
    </section>
  );
}
