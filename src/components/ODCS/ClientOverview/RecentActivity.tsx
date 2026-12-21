import History from "@react-spectrum/s2/icons/History";
import CheckmarkCircle from "@react-spectrum/s2/icons/CheckmarkCircle";
import Edit from "@react-spectrum/s2/icons/Edit";
import Send from "@react-spectrum/s2/icons/Send";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { activityItems } from "./overview.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const icons = { status: History, approval: CheckmarkCircle, revision: Edit, delivery: Send };
const timestamp = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Jakarta" });
const recentActivities = [...activityItems].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));

export default function RecentActivity() {
  return <CompactSection headingId="odcs-activity-heading" title="Recent Activity">
    <div className={overviewSurface}>
      <ol className={css.timelineList} aria-labelledby="odcs-activity-heading">
        {recentActivities.map(item => {
          const Icon = icons[item.kind];
          return <li className={css.timelineItem} key={item.id}>
            <span className={`${css.timelineIcon} ${style({ backgroundColor: "layer-1", color: "neutral-subdued" })}`} aria-hidden="true"><Icon /></span>
            <span className={css.timelineContent}>
              <span className={style({ font: "ui", fontWeight: "medium" })}>{item.description}</span>
              <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.request}</span>
            </span>
            <time className={`${css.timelineTime} ${style({ font: "ui-xs", color: "neutral-subdued" })}`} dateTime={item.timestamp}>{timestamp.format(new Date(item.timestamp))} WIB</time>
          </li>;
        })}
      </ol>
    </div>
  </CompactSection>;
}
