import type { ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ClientRequest } from "./requests.types";
import { formatShortRequestDate } from "./requests.utils";
import css from "./MyRequests.module.css";

export default function BoardView({ rows, actions }: { rows: readonly ClientRequest[]; actions: (request: ClientRequest) => ReactNode }) {
  return <div className={css.board}>
    {(["Active", "Completed", "Cancelled"] as const).map(status => {
      const matches = rows.filter(row => row.status === status);
      return <section key={status} className={css.boardColumn}>
        <h3 className={style({ font: "heading-sm" })}>{status} ({matches.length})</h3>
        {matches.map(row => <article key={row.id} className={css.boardCard}>
          <div className={css.requestListHeader}><strong>{row.name}</strong>{actions(row)}</div>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{row.id} · {row.type}</span>
          <span>{row.workflowStatus}</span>
          <span>{row.assignee} · {formatShortRequestDate(row.target)}</span>
        </article>)}
        {!matches.length && <p className={style({ font: "body-sm", color: "neutral-subdued" })}>No requests</p>}
      </section>;
    })}
  </div>;
}
