import { Badge } from "@react-spectrum/s2/Badge";
import { Link } from "@react-spectrum/s2/Link";
import Clock from "@react-spectrum/s2/icons/Clock";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { activeRequests } from "./overview.data";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const label = style({ font: "ui-xs", color: "neutral-subdued" });
const value = style({ font: "ui-sm" });
const heading = style({ font: "ui-sm", fontWeight: "medium", color: "neutral-subdued" });

export default function ActiveRequests() {
  return <CompactSection headingId="odcs-active-heading" title="Active Requests" action={
      <Link href="#odcs-my-requests" isStandalone>View All</Link>
  }>
    <div className={`${css.activeTableScroll} ${overviewSurface}`} role="region" aria-label="Active requests table" tabIndex={0}>
      <table className={`${css.activeTable} ${value}`} aria-labelledby="odcs-active-heading">
        <thead className={style({ backgroundColor: "layer-1" })}>
          <tr>
            {["Request Name / Type", "Assignee", "Status", "Progress", "Target Date"].map(column => (
              <th key={column} scope="col" className={heading}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {activeRequests.map(request => <tr key={request.id}>
            <th scope="row">
              <div className={css.activeCell}>
                <span className={style({ font: "ui", fontWeight: "medium" })}>{request.name}</span>
                <span className={label}>{request.service} · {request.id}</span>
              </div>
            </th>
            <td>{request.assignee}</td>
            <td><span className="inline-flex"><Badge size="S" variant="informative" fillStyle="subtle">{request.status}</Badge></span></td>
            <td><span className={css.workflowStage}><Clock aria-hidden="true" />{request.stage}</span></td>
            <td className={css.targetDate}>{request.target}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </CompactSection>;
}
