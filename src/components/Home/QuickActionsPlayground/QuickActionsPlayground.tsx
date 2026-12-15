"use client";

import { Container, Grid } from "@/components/Layout";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Switch } from "@react-spectrum/s2/Switch";
import { useTheme } from "@/providers/ThemeProvider";
import ActionVariants, { type ActionVariant } from "./ActionVariants";
import { workspaceByRole } from "../workspace.data";
import styles from "../Home.module.css";

const variants: { id: ActionVariant; label: string }[] = [
  { id: "tiles", label: "Vertical tiles" },
  { id: "horizontal", label: "Horizontal tiles" },
  { id: "centered", label: "Centered tiles" },
  { id: "compact", label: "Compact actions" },
  { id: "descriptive", label: "Descriptive list" },
];

export default function QuickActionsPlayground() {
  const { isDarkMode, setDarkMode } = useTheme();
  return (
    <Container className="flex flex-col gap-6 py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col items-start gap-2">
          <Link href="/playground">UI Playground</Link>
          <h1 className={style({ font: "heading-xl", fontWeight: "bold" })}>Quick Actions</h1>
        </div>
        <Switch isSelected={isDarkMode} onChange={setDarkMode}>Dark mode</Switch>
      </header>
      <Grid>
        <div className={`${styles.workspace} col-span-4 flex min-w-0 flex-col gap-8 md:col-span-8 lg:col-span-7`}>
          {variants.map(variant => (
            <section key={variant.id} aria-labelledby={`preview-${variant.id}`} className="flex min-w-0 flex-col gap-3">
              <h2 id={`preview-${variant.id}`} className={style({ font: "title", fontWeight: "medium", color: "heading" })}>{variant.label}</h2>
              <ActionVariants actions={workspaceByRole.user.actions} variant={variant.id} />
            </section>
          ))}
        </div>
      </Grid>
    </Container>
  );
}
