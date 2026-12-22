import type { ReactNode } from "react";
import { ActionMenu, MenuItem, MenuSection } from "@react-spectrum/s2/ActionMenu";
import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import InfoCircle from "@react-spectrum/s2/icons/InfoCircle";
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

export function RequestStatus({ request, showAttention = true }: { request: ClientRequest; showAttention?: boolean }) {
  const variant = request.status === "Completed" ? "positive" : request.status === "Active" ? "informative" : "neutral";
  return <span className={css.requestStatus}>
    <span className={css.statusBadge}><StatusLight size="S" variant={variant}>{request.workflowStatus}</StatusLight></span>
    {showAttention && request.needsAttention && <span className={style({ font: "ui-xs", color: "orange-1000" })}>Need Attention</span>}
  </span>;
}

function MobileTableItem({ request, actions }: { request: ClientRequest; actions: ReactNode }) {
  return <li className={css.mobileTableItem}>
    <div className={css.mobileTableIdentity}>
      <span className={primaryText}>{request.name}</span>
      <span className={secondaryText}>{request.id} · {request.type}</span>
      {request.needsAttention && <span className={style({ font: "ui-xs", color: "orange-1000" })}>Need Attention</span>}
    </div>
    <div className={css.mobileTableAction}>{actions}</div>
    <dl className={css.mobileTableDetails}>
      <div><dt className={secondaryText}>Assignee</dt><dd><Assignee name={request.assignee} /></dd></div>
      <div><dt className={secondaryText}>Target</dt><dd><time dateTime={request.target}>{formatShortRequestDate(request.target)}</time></dd></div>
      <div className={css.mobileTableStatus}><dt className={secondaryText}>Status</dt><dd><RequestStatus request={request} showAttention={false} /></dd></div>
    </dl>
  </li>;
}

function MobileListItem({ request, actions }: { request: ClientRequest; actions: ReactNode }) {
  const ServiceIcon = request.type === "Video" ? Filmstrip : request.type === "Photo" ? Camera : FileText;
  const date = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "UTC" })
    .format(new Date(`${request.target}T00:00:00Z`));
  return <li className={css.mobileListItem}>
    <span className={css.mobileListIcon} aria-hidden="true"><ServiceIcon /></span>
    <div className={css.mobileListContent}>
      <span className={primaryText}>{request.name}</span>
      <span className={secondaryText}>{request.id} · {request.type}</span>
      <span className={secondaryText}>{request.assignee} · <time dateTime={request.target}>{date}</time></span>
      <span className={css.mobileListStatus}>
        <RequestStatus request={request} showAttention={false} />
        {request.needsAttention && <span className={`${css.mobileListAttention} ${style({ color: "orange-1000" })}`} role="img" aria-label="Need Attention"><InfoCircle /></span>}
      </span>
    </div>
    <div className={css.mobileListAction}>{actions}</div>
  </li>;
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
  if (view === "calendar") return <CalendarView rows={rows} actions={rowActions} onDetail={onDetail} />;

  if (view === "list") return <>
    <ul aria-label="Request list" className={`${css.requestList} ${css.desktopRequestList} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
    {rows.map(row => {
      const ServiceIcon = row.type === "Video" ? Filmstrip : row.type === "Photo" ? Camera : FileText;
      return <li key={row.id} className={css.requestListRow}>
        <span className={`${css.requestServiceIcon} ${style({ backgroundColor: "gray-100", color: "neutral-subdued" })}`} aria-hidden="true"><ServiceIcon /></span>
        <div className={css.requestListBody}>
          <div className={css.requestListHeader}>
            <div className={css.requestIdentity}>
              <span className={primaryText}>{row.name}</span>
              <span className={secondaryText}>{row.id} · {row.type}</span>
            </div>
            {rowActions(row)}
          </div>
          <RequestStatus request={row} />
          <div className={`${css.requestListMeta} ${style({ font: "ui-xs", color: "neutral-subdued" })}`}>
            <Assignee name={row.assignee} />
            <span>Target <time dateTime={row.target}>{formatShortRequestDate(row.target)}</time></span>
          </div>
        </div>
      </li>;
    })}
    </ul>
    <ul aria-label="Request list" className={`${css.requestList} ${css.mobileRequestList} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
      {rows.map(row => <MobileListItem key={row.id} request={row} actions={rowActions(row)} />)}
    </ul>
  </>;
  const tableRows = rows.map(row => ({
    id: row.id,
    cells: {
      request: <div className={css.requestIdentity}>
        <span className={primaryText}>{row.name}</span>
        <span className={secondaryText}>{row.id} · {row.type}</span>
        {row.needsAttention && <span className={style({ font: "ui-xs", color: "orange-1000" })}>Need Attention</span>}
      </div>,
      assignee: <Assignee name={row.assignee} />,
      status: <RequestStatus request={row} showAttention={false} />,
      target: <time className={css.requestTarget} dateTime={row.target} title={formatRequestDate(row.target)}>{formatShortRequestDate(row.target)}</time>,
      actions: rowActions(row),
    },
  }));

  return <div className={css.tableView}>
    <div className={css.desktopTable}><InformationTable label="Request list" columns={columns} density="compact" showMobileLabels rows={tableRows} /></div>
    <ul aria-label="Request list" className={`${css.mobileTableList} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>{rows.map(row => <MobileTableItem key={row.id} request={row} actions={rowActions(row)} />)}</ul>
  </div>;
}
