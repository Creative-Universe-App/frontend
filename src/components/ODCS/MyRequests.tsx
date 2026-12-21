"use client";

import { useState } from "react";
import { Tabs, Tab, TabList, TabPanel } from "@react-spectrum/s2/Tabs";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { Button } from "@react-spectrum/s2/Button";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { InformationTable } from "@/components/InformationTable";
import css from "./MyRequests.module.css";

type Request = { id: string; name: string; type: string; assignee: string; status: string; needsAttention?: boolean; submitted: string; target: string; updated: string; brief: string };
const requests: Request[] = [
  { id: "REQ-024", name: "Desain kampanye akhir tahun", type: "Design", assignee: "Rina Putri", status: "Active", needsAttention: true, submitted: "2026-12-08", target: "2026-12-29", updated: "2026-12-21", brief: "Materi desain untuk kampanye akhir tahun." },
  { id: "REQ-023", name: "Video profil produk", type: "Video", assignee: "Dimas Pratama", status: "Active", needsAttention: true, submitted: "2026-12-07", target: "2026-12-30", updated: "2026-12-20", brief: "Video pengenalan produk untuk kanal digital." },
  { id: "REQ-022", name: "Foto katalog produk", type: "Photo", assignee: "Nadia Sari", status: "Completed", submitted: "2026-11-30", target: "2026-12-18", updated: "2026-12-18", brief: "Foto produk untuk katalog digital." },
  { id: "REQ-021", name: "Banner promosi toko", type: "Design", assignee: "Rina Putri", status: "Cancelled", submitted: "2026-11-27", target: "2026-12-17", updated: "2026-12-15", brief: "Banner promosi untuk toko." },
  { id: "REQ-020", name: "Konten media sosial", type: "Design", assignee: "Belum ditugaskan", status: "Active", submitted: "2026-11-25", target: "2027-01-05", updated: "2026-12-14", brief: "Paket konten media sosial untuk peluncuran." },
  { id: "REQ-019", name: "Video acara internal", type: "Video", assignee: "Dimas Pratama", status: "Completed", submitted: "2026-11-20", target: "2026-12-10", updated: "2026-12-10", brief: "Dokumentasi acara internal." },
  { id: "REQ-018", name: "Foto materi promosi", type: "Photo", assignee: "Nadia Sari", status: "Active", needsAttention: true, submitted: "2026-11-19", target: "2026-12-27", updated: "2026-12-09", brief: "Foto untuk materi promosi terbaru." },
];
const services = ["All", "Design", "Video", "Photo"];
const statuses = ["All", "Active", "Need Attention", "Completed", "Cancelled"];
const categories: Record<string, string> = { "REQ-024": "Campaign", "REQ-023": "Product", "REQ-022": "Product", "REQ-021": "Promotion", "REQ-020": "Campaign", "REQ-019": "Event", "REQ-018": "Promotion" };
const columns = ["Request ID", "Request Name", "Type", "Assignee", "Status", "Submitted Date", "Target Date", "Last Updated", "Actions"].map(label => ({ id: label, label, isAction: label === "Actions" }));
const date = (value: string) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));

export default function MyRequests({ initialRequestId }: { initialRequestId?: string }) {
  const [tab, setTab] = useState("All");
  const [status, setStatus] = useState("All");
  const [assignee, setAssignee] = useState("All");
  const [category, setCategory] = useState("All");
  const [from, setFrom] = useState("");
  const [until, setUntil] = useState("");
  const [preview, setPreview] = useState<Request>();
  const [cancelCandidate, setCancelCandidate] = useState<Request>();
  const [cancelled, setCancelled] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [selected, setSelected] = useState<Request | undefined>(() => requests.find(row => row.id === initialRequestId));
  const filtered = requests.map(row => cancelled.includes(row.id) ? { ...row, status: "Cancelled", needsAttention: false } : row).filter(row =>
    (tab === "All" || row.type === tab) && (status === "All" || (status === "Need Attention" ? row.needsAttention : row.status === status)) &&
    (assignee === "All" || row.assignee === assignee) && (category === "All" || categories[row.id] === category) &&
    (!from || row.submitted >= from) && (!until || row.submitted <= until) &&
    `${row.id} ${row.name}`.toLowerCase().includes(query.trim().toLowerCase())
  ).sort((a, b) => sort === "oldest" ? a.submitted.localeCompare(b.submitted) : sort === "target" ? a.target.localeCompare(b.target) : sort === "updated" ? b.updated.localeCompare(a.updated) : b.submitted.localeCompare(a.submitted));
  const totalPages = Math.max(1, Math.ceil(filtered.length / Number(pageSize)));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * Number(pageSize), currentPage * Number(pageSize));
  const reset = () => setPage(1);
  if (selected) return <section className={css.detail} aria-labelledby="request-detail-title">
    <Button variant="secondary" onPress={() => {
      setSelected(undefined);
      if (initialRequestId) window.location.hash = "#odcs-my-requests";
    }}>Kembali ke My Requests</Button>
    <h2 id="request-detail-title" className={style({ font: "heading" })}>{selected.name}</h2>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh · {selected.id}</p>
    <dl className={css.detailGrid}>
      {[["Request ID", selected.id], ["Request Name", selected.name], ["Type", selected.type], ["Assignee", selected.assignee], ["Status", selected.status], ["Submitted Date", date(selected.submitted)], ["Target Date", date(selected.target)], ["Last Updated", date(selected.updated)], ["Brief", selected.brief]].map(([label, value]) => <div key={label}><dt className={style({ font: "ui-sm", color: "neutral-subdued" })}>{label}</dt><dd className={style({ font: "body" })}>{value}</dd></div>)}
    </dl>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Pengelolaan request belum terhubung pada pratinjau ini.</p>
  </section>;
  const content = <div className={css.content}>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh untuk pratinjau.</p>
    <div className={css.toolbar}>
      <Picker label="Status / tindakan" selectedKey={status} onSelectionChange={key => { setStatus(String(key)); reset(); }}>{statuses.map(item => <PickerItem id={item} key={item}>{item === "Need Attention" ? "Need Attention · tindakan" : item}</PickerItem>)}</Picker>
      <SearchField aria-label="Search by title or ID" placeholder="Search title or ID" value={query} onChange={value => { setQuery(value); reset(); }} />
      <Picker label="Sort" selectedKey={sort} onSelectionChange={key => { setSort(String(key)); reset(); }}><PickerItem id="newest">Newest</PickerItem><PickerItem id="oldest">Oldest</PickerItem><PickerItem id="target">Target Date</PickerItem><PickerItem id="updated">Last Updated</PickerItem></Picker>
    </div>
    <details className={css.filters}>
      <summary className={style({ font: "ui" })}>Advanced Filter</summary>
      <div className={css.toolbar}>
        <Picker label="Assignee" selectedKey={assignee} onSelectionChange={key => { setAssignee(String(key)); reset(); }}>{["All", ...new Set(requests.map(row => row.assignee))].map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
        <Picker label="Category" selectedKey={category} onSelectionChange={key => { setCategory(String(key)); reset(); }}>{["All", ...new Set(Object.values(categories))].map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
        <label className={style({ font: "ui-sm" })}>Submitted from <input className={css.dateInput} type="date" value={from} max={until || undefined} onChange={event => { setFrom(event.target.value); reset(); }} /></label>
        <label className={style({ font: "ui-sm" })}>Submitted until <input className={css.dateInput} type="date" value={until} min={from || undefined} onChange={event => { setUntil(event.target.value); reset(); }} /></label>
        <Button variant="secondary" onPress={() => { setStatus("All"); setAssignee("All"); setCategory("All"); setFrom(""); setUntil(""); setQuery(""); reset(); }}>Reset filters</Button>
      </div>
    </details>
    {preview && <section className={css.preview} aria-label={`Quick preview ${preview.name}`}>
      <div><h2 className={style({ font: "heading-sm" })}>{preview.name}</h2><p className={style({ font: "body-sm", color: "neutral-subdued" })}>{preview.id} · {preview.type} · {preview.status}</p><p className={style({ font: "body" })}>{preview.brief}</p></div>
      <div className={css.toolbar}><Button variant="secondary" onPress={() => setSelected(preview)}>View Detail</Button><Button variant="secondary" onPress={() => setPreview(undefined)}>Tutup</Button></div>
    </section>}
    {cancelCandidate && <section className={css.preview} role="alert" aria-label="Konfirmasi pembatalan contoh">
      <p className={style({ font: "body" })}>Batalkan request contoh {cancelCandidate.id}? Perubahan hanya berlaku di pratinjau ini.</p>
      <div className={css.toolbar}><Button variant="negative" onPress={() => { setCancelled(current => [...current, cancelCandidate.id]); setPreview(undefined); setCancelCandidate(undefined); }}>Batalkan request contoh</Button><Button variant="secondary" onPress={() => setCancelCandidate(undefined)}>Kembali</Button></div>
    </section>}
    {rows.length ? <InformationTable label="Request list" columns={columns} showMobileLabels rows={rows.map(row => ({ id: row.id, cells: {
      "Request ID": row.id, "Request Name": row.name, Type: row.type, Assignee: row.assignee, Status: row.needsAttention ? <span>{row.status} · Perlu tindakan</span> : row.status, "Submitted Date": date(row.submitted), "Target Date": date(row.target), "Last Updated": date(row.updated), Actions: <ActionMenu isQuiet aria-label={`Actions for ${row.name}`}><MenuItem id="preview" onAction={() => setPreview(row)}>Quick Preview</MenuItem><MenuItem id="details" onAction={() => setSelected(row)}>View Detail</MenuItem><MenuItem id="discussion" isDisabled>Open Discussion (belum tersedia)</MenuItem><MenuItem id="cancel" isDisabled={row.status === "Cancelled" || row.status === "Completed"} onAction={() => setCancelCandidate(row)}>Cancel Request (contoh)</MenuItem></ActionMenu>,
    } }))} /> : <p role="status" className={style({ font: "body" })}>Tidak ada request yang cocok dengan filter.</p>}
    <div className={css.pagination}>
      <span className={style({ font: "body-sm" })}>{filtered.length} request · Halaman {currentPage} dari {totalPages}</span>
      <Picker label="Items per page" selectedKey={pageSize} onSelectionChange={key => { setPageSize(String(key)); reset(); }}><PickerItem id="5">5</PickerItem><PickerItem id="10">10</PickerItem><PickerItem id="20">20</PickerItem></Picker>
      <Button variant="secondary" isDisabled={currentPage <= 1} onPress={() => setPage(currentPage - 1)}>Sebelumnya</Button>
      <Button variant="secondary" isDisabled={currentPage >= totalPages} onPress={() => setPage(currentPage + 1)}>Berikutnya</Button>
    </div>
  </div>;
  return <Tabs aria-label="Request service" selectedKey={tab} onSelectionChange={key => { setTab(String(key)); reset(); }} styles={style({ width: "full" })}>
    <TabList>{services.map(item => <Tab id={item} key={item}>{item}</Tab>)}</TabList>
    {services.map(item => <TabPanel id={item} key={item}>{content}</TabPanel>)}
  </Tabs>;
}
