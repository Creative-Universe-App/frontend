import { Dialog, Heading, Content, ButtonGroup, Button } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./MyRequests.module.css";
import type { ClientRequest } from "./requests.types";
import { formatRequestDate } from "./requests.utils";

export default function QuickPreview({ request, onDetail, onClose }: {
  request: ClientRequest;
  onDetail: () => void;
  onClose: () => void;
}) {
  const fields = [
    ["Workflow Status", request.workflowStatus],
    ["Assignee", request.assignee],
    ["Submitted Date", formatRequestDate(request.submitted)],
    ["Target Date", formatRequestDate(request.target)],
    ["Last Updated", formatRequestDate(request.updated)],
  ];
  return <Dialog size="M">
    <Heading>{request.name}</Heading>
    <Content>
      <p className={style({ font: "body-sm", color: "neutral-subdued" })}>{request.id} · {request.type}</p>
      <dl className={css.detailGrid}>
        {fields.map(([label, value]) => <div key={label}>
          <dt className={style({ font: "ui-xs", color: "neutral-subdued" })}>{label}</dt>
          <dd className={style({ font: "body" })}>{value}</dd>
        </div>)}
      </dl>
      <h3 className={style({ font: "heading-sm" })}>Brief Summary</h3>
      <p className={style({ font: "body" })}>{request.brief}</p>
    </Content>
    <ButtonGroup>
      <Button variant="secondary" onPress={onClose}>Close</Button>
      <Button variant="accent" onPress={onDetail}>View Detail</Button>
    </ButtonGroup>
  </Dialog>;
}
