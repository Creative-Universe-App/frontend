import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { activeRequests } from "./overview.data";
import css from "./Overview.module.css";

const label = style({ font: "ui-xs", color: "neutral-subdued" });
const value = style({ font: "ui-sm" });

export default function ActiveRequests() {
  return <section aria-labelledby="odcs-active-heading" className="flex min-w-0 flex-col gap-2">
    <div className={css.activeHeader}>
      <h2 id="odcs-active-heading" className={style({ font: "title", fontWeight: "medium", color: "heading" })}>Active Requests</h2>
      <Link href="#odcs-my-requests" isStandalone>View All</Link>
    </div>
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
      <ul className={css.activeList} aria-labelledby="odcs-active-heading">
        {activeRequests.map(request => <li className={css.activeRow} key={request.id}>
          <div className={css.activeCell}>
            <span className={style({ font: "ui" })}>{request.name}</span>
            <span className={label}>{request.service} · {request.id}</span>
          </div>
          <div className={css.activeCell}><span className={label}>Assignee</span><span className={value}>{request.assignee}</span></div>
          <div className={css.activeCell}><span className={label}>Status · Progress</span><span className={value}>{request.status} · {request.stage}</span></div>
          <div className={css.activeCell}><span className={label}>Target Date</span><span className={value}>{request.target}</span></div>
        </li>)}
      </ul>
    </div>
  </section>;
}
