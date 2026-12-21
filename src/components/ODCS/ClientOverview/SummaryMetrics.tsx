import { Card } from "@react-spectrum/s2/Card";
import File from "@react-spectrum/s2/icons/File";
import Clock from "@react-spectrum/s2/icons/Clock";
import AlertTriangle from "@react-spectrum/s2/icons/AlertTriangle";
import CheckmarkCircle from "@react-spectrum/s2/icons/CheckmarkCircle";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { summaryMetrics } from "./overview.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const icons = { total: File, active: Clock, attention: AlertTriangle, completed: CheckmarkCircle };

export default function SummaryMetrics() {
  return <CompactSection headingId="client-summary-heading" title="Summary Metrics" action={
    <p className={style({ font: "ui-sm", color: "neutral-subdued", margin: 0 })}>Data contoh untuk pratinjau.</p>
  }>
    <div className={css.summaryGrid}>
      {summaryMetrics.map(({ id, label, value }) => {
        const Icon = icons[id];
        return <div key={id} className={overviewSurface}>
          <Card size="L" density="compact" variant="quiet" styles={style({ width: "full", alignSelf: "stretch" })}>
            <div className={css.summaryCard}>
              <div className={css.metricHeading}>
                <span className={style({ font: "ui", fontWeight: "medium" })}>{label}</span>
                <span className={style({ color: "neutral-subdued" })} aria-hidden="true"><Icon /></span>
              </div>
              <span className={style({ font: "heading-xl", color: "neutral" })}>{value}</span>
              <span className={`${css.metricNote} ${style({ font: "ui-xs", color: "neutral-subdued" })}`}>
                {id === "attention" ? "Tindakan diperlukan" : null}
              </span>
            </div>
          </Card>
        </div>;
      })}
    </div>
  </CompactSection>;
}
