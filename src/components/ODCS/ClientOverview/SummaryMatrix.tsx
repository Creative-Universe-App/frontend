import { Card } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { summaryMetrics } from "./overview.data";
import css from "./Overview.module.css";

export default function SummaryMatrix() {
  return <CompactSection headingId="client-summary-heading" title="Summary Matrix">
    <p className={style({ font: "ui-sm", color: "neutral-subdued" })}>Data contoh untuk pratinjau.</p>
    <div className={css.summaryGrid}>
      {summaryMetrics.map(([label, value]) => (
        <div key={label} className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
          <Card size="L" density="compact" variant="quiet" styles={style({ width: "full", alignSelf: "stretch" })}>
            <div className={css.summaryCard}>
              <span className={style({ font: "ui" })}>{label}</span>
              <span className={style({ font: "heading-xl", color: "neutral" })}>{value}</span>
              <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>Request</span>
            </div>
          </Card>
        </div>
      ))}
    </div>
  </CompactSection>;
}
