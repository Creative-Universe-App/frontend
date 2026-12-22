import { ActionMenu, MenuItem, MenuSection } from "@react-spectrum/s2/ActionMenu";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { InformationTable, type InformationTableColumn } from "@/components/InformationTable";
import type { ClientRequest, RequestView } from "./requests.types";
import { formatRequestDate, formatShortRequestDate } from "./requests.utils";
import css from "./MyRequests.module.css";
import BoardView from "./BoardView";
import CalendarView from "./CalendarView";

const columns: InformationTableColumn[] = [
  { id: "request", label: "Request" },
  { id: "assignee", label: "Assignee" },
  { id: "status", label: "Status" },
  { id: "target", label: "Target" },
  { id: "actions", label: "Actions", align: "center", isAction: true },
];

const primaryText = style({ font: "ui", fontWeight: "medium" });
const secondaryText = style({ font: "ui-xs", color: "neutral-subdued" });
const initialsStyle = style({ font: "ui-xs", fontWeight: "medium", color: "neutral", backgroundColor: "gray-100" });

export function Assignee({ name }: { name: string }) {
  const initials = name === "Belum ditugaskan" ? "–" : name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  return <span className={css.assignee}>
    <span className={`${css.assigneeInitials} ${initialsStyle}`} aria-hidden="true">{initials || "–"}</span>
    <span>{name}</span>
  </span>;
}

export function RequestStatus({ request }: { request: ClientRequest }) {
  const variant = request.status === "Completed" ? "positive" : request.status === "Active" ? "informative" : "neutral";
  return <span className={css.requestStatus}>
    <span className={css.statusBadge}><StatusLight size="S" variant={variant}>{request.workflowStatus}</StatusLight></span>
    {request.needsAttention && <span className={secondaryText}>Perlu tindakan</span>}
  </span>;
}

interface RequestCollectionProps {
  rows: readonly ClientRequest[];
  view: RequestView;
  onPreview: (request: ClientRequest) => void;
  onDetail: (request: ClientRequest) => void;
  onCancel: (request: ClientRequest) => void;
}

export default function RequestCollection({ rows, view, onPreview, onDetail, onCancel }: RequestCollectionProps) {
  if (!rows.length) {
    return <p role="status" className={style({ font: "body" })}>Tidak ada request yang cocok dengan filter.</p>;
  }

  const rowActions = (row: ClientRequest) => <ActionMenu size="S" isQuiet aria-label={`Actions for ${row.name}`}>
    <MenuItem id="preview" onAction={() => onPreview(row)}>Quick Preview</MenuItem>
    <MenuItem id="details" onAction={() => onDetail(row)}>View Detail</MenuItem>
    <MenuItem id="discussion" isDisabled>Open Discussion (belum tersedia)</MenuItem>
    <MenuSection>
    <MenuItem id="cancel" isDisabled={row.status !== "Active" || !["Brief dikembalikan", "Menunggu Pemeriksaan Brief"].includes(row.workflowStatus)} onAction={() => onCancel(row)}>
      Cancel Request (contoh)
    </MenuItem>
    </MenuSection>
  </ActionMenu>;

  if (view === "board") return <BoardView rows={rows} actions={rowActions} />;
  if (view === "calendar") return <CalendarView rows={rows} actions={rowActions} />;

  if (view === "list") return <ul aria-label="Request list" className={`${css.requestList} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
    {rows.map(row => <li key={row.id} className={css.requestListRow}>
      <div className={css.requestListHeader}>
        <div>
          <p className={style({ font: "ui", fontWeight: "medium" })}>{row.name}</p>
          <p className={style({ font: "ui-sm", color: "neutral-subdued" })}>{row.id} · {row.type}</p>
        </div>
        {rowActions(row)}
      </div>
      <dl className={`${css.requestListDetails} ${style({ font: "ui-sm" })}`}>
        <div><dt className={secondaryText}>Assignee</dt><dd><Assignee name={row.assignee} /></dd></div>
        <div><dt className={secondaryText}>Status</dt><dd><RequestStatus request={row} /></dd></div>
        <div><dt className={secondaryText}>Target</dt><dd><time dateTime={row.target}>{formatShortRequestDate(row.target)}</time></dd></div>
      </dl>
    </li>)}
  </ul>;

  const tableRows = rows.map(row => ({
    id: row.id,
    cells: {
      request: <div className={css.requestIdentity}>
        <span className={primaryText}>{row.name}</span>
        <span className={secondaryText}>{row.id} · {row.type}</span>
      </div>,
      assignee: <Assignee name={row.assignee} />,
      status: <RequestStatus request={row} />,
      target: <time className={css.requestTarget} dateTime={row.target} title={formatRequestDate(row.target)}>{formatShortRequestDate(row.target)}</time>,
      actions: rowActions(row),
    },
  }));

  return <InformationTable label="Request list" columns={columns} density="compact" showMobileLabels rows={tableRows} />;
}
