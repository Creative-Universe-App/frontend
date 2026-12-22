"use client";

import type { CSSProperties } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";
import { CompactSection } from "@/components/SectionHeader";
import { distribution } from "./overview.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const legendColors = [
  style({ backgroundColor: "blue-900" }),
  style({ backgroundColor: "blue-600" }),
  style({ backgroundColor: "blue-300" }),
];

const darkLegendColors = [
  style({ backgroundColor: "blue-1100" }),
  style({ backgroundColor: "blue-900" }),
  style({ backgroundColor: "blue-700" }),
];

const lightChartColors = style({ "--chart-active": { type: "backgroundColor", value: "blue-900" }, "--chart-completed": { type: "backgroundColor", value: "blue-600" }, "--chart-cancelled": { type: "backgroundColor", value: "blue-300" } });
const darkChartColors = style({ "--chart-active": { type: "backgroundColor", value: "blue-1100" }, "--chart-completed": { type: "backgroundColor", value: "blue-900" }, "--chart-cancelled": { type: "backgroundColor", value: "blue-700" } });

export default function RequestDistribution() {
  const { isDarkMode } = useTheme();
  const entries = distribution;
  const total = entries.reduce((sum, entry) => sum + entry.value, 0);
  const segments = {
    "--active-end": `${total ? entries[0].value / total * 100 : 0}%`,
    "--completed-end": `${total ? (entries[0].value + entries[1].value) / total * 100 : 0}%`,
  } as CSSProperties;
  const summary = entries.map(entry => `${entry.label} ${entry.value}`).join(", ");
  return <CompactSection headingId="odcs-distribution-heading" title="Request Distribution">
    <div className={`${css.distributionPanel} ${overviewSurface}`}>
      <div className={`${css.distributionChart} ${isDarkMode ? darkChartColors : lightChartColors}`} style={segments} role="img" aria-label={`Distribusi contoh berdasarkan jenis layanan: ${summary}`}>
        <span className={`${css.distributionCenter} ${style({ backgroundColor: "base" })}`} aria-hidden="true">
          <span className={style({ font: "heading-lg", color: "neutral" })}>{total}</span>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>Total</span>
        </span>
      </div>
      <ul className={`${css.distributionLegend} ${style({ font: "ui-sm", color: "neutral-subdued" })}`}>
        {entries.map((entry, index) => <li key={entry.label}>
          <span className={`${css.legendSwatch} ${isDarkMode ? darkLegendColors[index] : legendColors[index]}`} aria-hidden="true" />
          <span>{entry.label}</span>
          <span className={`${css.legendCount} ${style({ fontWeight: "medium", color: "neutral" })}`}>{entry.value}</span>
        </li>)}
      </ul>
    </div>
  </CompactSection>;
}
