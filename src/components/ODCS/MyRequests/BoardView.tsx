import type { ReactNode } from "react";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import Calendar from "@react-spectrum/s2/icons/Calendar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ClientRequest } from "./requests.types";
import { formatShortRequestDate } from "./requests.utils";
import css from "./MyRequests.module.css";

type LifecycleStatus = ClientRequest["status"];
const statuses: readonly LifecycleStatus[] = ["Active", "Completed", "Cancelled"];
const statusVariant = (status: LifecycleStatus) => status === "Active" ? "informative" : status === "Completed" ? "positive" : "neutral";
const shortDate = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });

function MobileBoardCard({ request, actions }: { request: ClientRequest; actions: ReactNode }) {
  const initials = request.assignee === "Belum ditugaskan" ? "–" : request.assignee.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  return <article className={`${css.mobileBoardCard} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
    <div className={css.mobileBoardCardHeader}>
      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{request.type}</span>
      {actions}
    </div>
    <span className={style({ font: "ui", fontWeight: "medium" })}>{request.name}</span>
    <StatusLight size="S" variant={statusVariant(request.status)}>{request.workflowStatus}</StatusLight>
    {request.needsAttention && <span className={style({ font: "ui-xs", color: "orange-1000" })}>Need Attention</span>}
    <div className={css.mobileBoardCardFooter}>
      <span className={`${css.mobileBoardDate} ${style({ font: "ui-xs", color: "neutral-subdued" })}`}><Calendar aria-hidden="true" /><time dateTime={request.target}>{shortDate.format(new Date(`${request.target}T00:00:00Z`))}</time></span>
      <span className={`${css.assigneeInitials} ${style({ font: "ui-xs", fontWeight: "medium", color: "neutral", backgroundColor: "gray-100" })}`} title={request.assignee} aria-label={`Assignee: ${request.assignee}`}>{initials}</span>
    </div>
  </article>;
}

export default function BoardView({ rows, actions }: { rows: readonly ClientRequest[]; actions: (request: ClientRequest) => ReactNode }) {
  return <>
  <div className={css.board}>
    {statuses.map(status => {
      const matches = rows.filter(row => row.status === status);
      return <section key={status} className={css.boardColumn}>
        <h3 className={style({ font: "heading-sm" })}>{status} ({matches.length})</h3>
        {matches.map(row => <article key={row.id} className={css.boardCard}>
          <div className={css.requestListHeader}><span className={style({ font: "ui", fontWeight: "medium" })}>{row.name}</span>{actions(row)}</div>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{row.id} · {row.type}</span>
          <span className={style({ font: "ui-sm" })}>{row.workflowStatus}</span>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{row.assignee} · {formatShortRequestDate(row.target)}</span>
        </article>)}
        {!matches.length && <p className={style({ font: "body-sm", color: "neutral-subdued" })}>No requests</p>}
      </section>;
    })}
  </div>
  <div className={css.mobileBoard}>
    {statuses.map(status => {
      const matches = rows.filter(row => row.status === status);
      return <details key={status} className={css.mobileBoardGroup}>
        <summary className={css.mobileBoardHeading}>
          <StatusLight size="S" variant={statusVariant(status)}><span className={style({ font: "ui", fontWeight: "medium" })}>{status}</span></StatusLight>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{matches.length}</span>
          <ChevronRight aria-hidden="true" />
        </summary>
        <div className={css.mobileBoardCards}>
          {matches.map(row => <MobileBoardCard key={row.id} request={row} actions={actions(row)} />)}
          {!matches.length && <p className={style({ font: "body-sm", color: "neutral-subdued" })}>No requests</p>}
        </div>
      </details>;
    })}
  </div>
  </>;
}
