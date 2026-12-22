import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import layout from "../ClientCollection.module.css";
import css from "./MyRequests.module.css";
import type { ClientRequest } from "./requests.types";
import { formatRequestDate } from "./requests.utils";

export default function RequestDetail({ request, onBack }: { request: ClientRequest; onBack: () => void }) {
  const fields = [
    ["Request ID", request.id],
    ["Request Name", request.name],
    ["Type", request.type],
    ["Assignee", request.assignee],
    ["Workflow Status", request.workflowStatus],
    ["Lifecycle Status", request.status],
    ["Submitted Date", formatRequestDate(request.submitted)],
    ["Target Date", formatRequestDate(request.target)],
    ["Last Updated", formatRequestDate(request.updated)],
    ["Brief", request.brief],
  ];

  return <section className={layout.detail} aria-labelledby="request-detail-title">
    <Button variant="secondary" onPress={onBack}>Kembali ke My Requests</Button>
    <h2 id="request-detail-title" className={style({ font: "heading" })}>{request.name}</h2>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh · {request.id}</p>
    <dl className={css.detailGrid}>
      {fields.map(([label, value]) => <div key={label}>
        <dt className={style({ font: "ui-sm", color: "neutral-subdued" })}>{label}</dt>
        <dd className={style({ font: "body" })}>{value}</dd>
      </div>)}
    </dl>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Pengelolaan request belum terhubung pada pratinjau ini.</p>
  </section>;
}
