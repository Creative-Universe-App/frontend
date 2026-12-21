"use client";

import { useState, type CSSProperties } from "react";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { distribution } from "./overview.data";
import css from "./Overview.module.css";

const legendColors = [
  style({ backgroundColor: "blue-900" }),
  style({ backgroundColor: "blue-600" }),
  style({ backgroundColor: "blue-300" }),
];

export default function RequestDistribution() {
  const [mode, setMode] = useState<"service" | "status">("service");
  const entries = distribution[mode];
  const total = entries.reduce((sum, entry) => sum + entry.value, 0);
  const segments = {
    "--active-end": `${total ? entries[0].value / total * 100 : 0}%`,
    "--completed-end": `${total ? (entries[0].value + entries[1].value) / total * 100 : 0}%`,
  } as CSSProperties;
  const summary = entries.map(entry => `${entry.label} ${entry.value}`).join(", ");
  return <CompactSection headingId="odcs-distribution-heading" title="Request Distribution">
    <div className={`${css.distributionPanel} ${style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}`}>
      <div className={`${css.distributionChart} ${style({ "--chart-active": { type: "backgroundColor", value: "blue-900" }, "--chart-completed": { type: "backgroundColor", value: "blue-600" }, "--chart-cancelled": { type: "backgroundColor", value: "blue-300" } })}`} style={segments} role="img" aria-label={`Distribusi contoh berdasarkan ${mode === "service" ? "jenis layanan" : "status lifecycle"}: ${summary}`}>
        <span className={`${css.distributionCenter} ${style({ backgroundColor: "base", font: "ui-sm", color: "neutral-subdued" })}`} aria-hidden="true">{total} total</span>
      </div>
      <div className={css.distributionText}>
        <Picker label="Distribusi berdasarkan" selectedKey={mode} onSelectionChange={key => { if (key === "service" || key === "status") setMode(key); }} size="S">
          <PickerItem id="service">Jenis layanan</PickerItem>
          <PickerItem id="status">Lifecycle status</PickerItem>
        </Picker>
        <ul className={`${css.distributionLegend} ${style({ font: "ui-sm", color: "neutral-subdued" })}`}>
          {entries.map((entry, index) => <li key={entry.label}><span className={legendColors[index]} aria-hidden="true" />{entry.label} · {entry.value}</li>)}
        </ul>
      </div>
    </div>
  </CompactSection>;
}
