import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { CSSProperties } from "react";
import { CompactSection } from "@/components/SectionHeader";
import { distribution } from "./overview.data";
import css from "./Overview.module.css";

export default function RequestDistribution() {
  const segments = {
    "--active-end": `${distribution.active / distribution.total * 100}%`,
    "--completed-end": `${(distribution.active + distribution.completed) / distribution.total * 100}%`,
  } as CSSProperties;
  return <CompactSection headingId="odcs-distribution-heading" title="Request Distribution">
    <div className={`${css.distributionPanel} ${style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}`}>
      <div className={`${css.distributionChart} ${style({ "--chart-active": { type: "backgroundColor", value: "blue-900" }, "--chart-completed": { type: "backgroundColor", value: "blue-600" }, "--chart-attention": { type: "backgroundColor", value: "blue-300" } })}`} style={segments} role="img" aria-label={`Distribusi status contoh: ${distribution.active} aktif, ${distribution.completed} selesai, ${distribution.attention} perlu perhatian`}>
        <span className={`${css.distributionCenter} ${style({ backgroundColor: "base", font: "ui-sm", color: "neutral-subdued" })}`} aria-hidden="true">{distribution.total} total</span>
      </div>
      <div className={css.distributionText}>
        <p className={style({ font: "ui", fontWeight: "medium" })}>Berdasarkan status</p>
        <ul className={`${css.distributionLegend} ${style({ font: "ui-sm", color: "neutral-subdued" })}`}>
          <li><span className={style({ backgroundColor: "blue-900" })} />Active · {distribution.active}</li>
          <li><span className={style({ backgroundColor: "blue-600" })} />Completed · {distribution.completed}</li>
          <li><span className={style({ backgroundColor: "blue-300" })} />Need Attention · {distribution.attention}</li>
        </ul>
      </div>
    </div>
  </CompactSection>;
}
