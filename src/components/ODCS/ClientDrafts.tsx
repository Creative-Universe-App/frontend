"use client";

import { useState } from "react";
import { Tabs, Tab, TabList, TabPanel } from "@react-spectrum/s2/Tabs";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { InformationTable } from "@/components/InformationTable";
import css from "./MyRequests.module.css";

type Draft = { id: string; name: string; type: string; category: string; brief: string; created: string; updated: string };
const examples: Draft[] = [
  { id: "DR-006", name: "Desain materi peluncuran", type: "Design", category: "Campaign", brief: "Materi untuk peluncuran produk baru.", created: "2026-12-18", updated: "2026-12-21" },
  { id: "DR-005", name: "Video profil produk", type: "Video", category: "Product", brief: "Video pengenalan produk.", created: "2026-12-16", updated: "2026-12-20" },
  { id: "DR-004", name: "Foto katalog", type: "Photo", category: "Product", brief: "", created: "2026-12-13", updated: "2026-12-19" },
  { id: "DR-003", name: "Konten media sosial", type: "Design", category: "Campaign", brief: "Konten untuk kanal sosial.", created: "2026-12-10", updated: "2026-12-18" },
  { id: "DR-002", name: "Dokumentasi acara", type: "Video", category: "Event", brief: "", created: "2026-12-08", updated: "2026-12-17" },
  { id: "DR-001", name: "Foto promosi", type: "Photo", category: "Promotion", brief: "Foto untuk materi promosi.", created: "2026-12-05", updated: "2026-12-16" },
];
const services = ["All", "Design", "Video", "Photo"];
const categories = ["Campaign", "Product", "Event", "Promotion"];
const columns = ["Request Name", "Type", "Category", "Completeness", "Created Date", "Last Updated", "Actions"].map(label => ({ id: label, label, isAction: label === "Actions" }));
const formatDate = (value: string) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
const completeness = (draft: Draft) => Math.round([draft.name, draft.type, draft.category, draft.brief].filter(value => value.trim()).length / 4 * 100);

export default function ClientDrafts() {
  const [drafts, setDrafts] = useState(examples);
  const [service, setService] = useState("All");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [complete, setComplete] = useState("All");
  const [from, setFrom] = useState("");
  const [until, setUntil] = useState("");
  const [sort, setSort] = useState("updated");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [editing, setEditing] = useState<Draft>();
  const [deleting, setDeleting] = useState<Draft>();
  const [saved, setSaved] = useState(false);
  const reset = () => setPage(1);
  const filtered = drafts.filter(draft => (service === "All" || draft.type === service) && (category === "All" || draft.category === category) && (complete === "All" || (complete === "Complete" ? completeness(draft) === 100 : completeness(draft) < 100)) && (!from || draft.created >= from) && (!until || draft.created <= until) && draft.name.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => sort === "oldest" ? a.created.localeCompare(b.created) : sort === "newest" ? b.created.localeCompare(a.created) : b.updated.localeCompare(a.updated));
  const pages = Math.max(1, Math.ceil(filtered.length / Number(pageSize)));
  const currentPage = Math.min(page, pages);
  const rows = filtered.slice((currentPage - 1) * Number(pageSize), currentPage * Number(pageSize));
  if (editing) return <section className={css.detail} aria-labelledby="draft-editor-title">
    <Button variant="secondary" onPress={() => { setEditing(undefined); setSaved(false); }}>Kembali ke Drafts</Button>
    <h2 id="draft-editor-title" className={style({ font: "heading" })}>Edit Draft</h2>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh · perubahan hanya disimpan selama tab Drafts terbuka.</p>
    <form className={css.draftForm} onSubmit={event => { event.preventDefault(); setDrafts(current => current.map(draft => draft.id === editing.id ? editing : draft)); setSaved(true); }}>
      <TextField label="Request Name" isRequired value={editing.name} onChange={name => { setEditing({ ...editing, name }); setSaved(false); }} />
      <Picker label="Type" selectedKey={editing.type} onSelectionChange={key => { setEditing({ ...editing, type: String(key) }); setSaved(false); }}>{services.slice(1).map(item => <PickerItem key={item} id={item}>{item}</PickerItem>)}</Picker>
      <Picker label="Category" selectedKey={editing.category} onSelectionChange={key => { setEditing({ ...editing, category: String(key) }); setSaved(false); }}>{categories.map(item => <PickerItem key={item} id={item}>{item}</PickerItem>)}</Picker>
      <TextArea label="Brief" value={editing.brief} onChange={brief => { setEditing({ ...editing, brief }); setSaved(false); }} />
      <Button type="submit" variant="accent">Simpan draft contoh</Button>
      {saved && <p role="status" className={style({ font: "body-sm" })}>Draft contoh tersimpan sementara di tab Drafts.</p>}
    </form>
  </section>;
  const content = <div className={css.content}>
    <p className={style({ font: "body-sm", color: "neutral-subdued" })}>Data contoh untuk pratinjau.</p>
    <div className={css.toolbar}>
      <SearchField aria-label="Search draft titles" placeholder="Search draft titles" value={query} onChange={value => { setQuery(value); reset(); }} />
      <Picker label="Category" selectedKey={category} onSelectionChange={key => { setCategory(String(key)); reset(); }}><PickerItem id="All">All</PickerItem>{categories.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
      <Picker label="Completeness" selectedKey={complete} onSelectionChange={key => { setComplete(String(key)); reset(); }}><PickerItem id="All">All</PickerItem><PickerItem id="Complete">Complete</PickerItem><PickerItem id="Incomplete">Incomplete</PickerItem></Picker>
      <Picker label="Sort" selectedKey={sort} onSelectionChange={key => { setSort(String(key)); reset(); }}><PickerItem id="updated">Last Updated</PickerItem><PickerItem id="newest">Newest</PickerItem><PickerItem id="oldest">Oldest</PickerItem></Picker>
    </div>
    <div className={css.toolbar}>
      <label className={style({ font: "ui-sm" })}>Created from <input className={css.dateInput} type="date" value={from} max={until || undefined} onChange={event => { setFrom(event.target.value); reset(); }} /></label>
      <label className={style({ font: "ui-sm" })}>Created until <input className={css.dateInput} type="date" value={until} min={from || undefined} onChange={event => { setUntil(event.target.value); reset(); }} /></label>
      <Button variant="secondary" onPress={() => { setQuery(""); setCategory("All"); setComplete("All"); setFrom(""); setUntil(""); reset(); }}>Reset filters</Button>
    </div>
    {deleting && <section className={css.preview} role="alert" aria-label="Konfirmasi hapus draft contoh"><p className={style({ font: "body" })}>Hapus draft contoh “{deleting.name}”? Perubahan hanya berlaku di halaman ini.</p><div className={css.toolbar}><Button variant="negative" onPress={() => { setDrafts(current => current.filter(draft => draft.id !== deleting.id)); setDeleting(undefined); }}>Hapus draft contoh</Button><Button variant="secondary" onPress={() => setDeleting(undefined)}>Batal</Button></div></section>}
    {rows.length ? <InformationTable label="Draft collection" columns={columns} showMobileLabels rows={rows.map(draft => ({ id: draft.id, cells: {
      "Request Name": draft.name, Type: draft.type, Category: draft.category, Completeness: `${completeness(draft)}%`, "Created Date": formatDate(draft.created), "Last Updated": formatDate(draft.updated), Actions: <div className={css.draftActions}><Button variant="secondary" size="S" onPress={() => setEditing({ ...draft })}>Continue Editing</Button><ActionMenu isQuiet aria-label={`Actions for ${draft.name}`}><MenuItem id="delete" onAction={() => setDeleting(draft)}>Delete Draft</MenuItem></ActionMenu></div>,
    } }))} /> : <p role="status" className={style({ font: "body" })}>Tidak ada draft yang cocok dengan filter.</p>}
    <div className={css.pagination}><span className={style({ font: "body-sm" })}>{filtered.length} draft · Halaman {currentPage} dari {pages}</span><Picker label="Items per page" selectedKey={pageSize} onSelectionChange={key => { setPageSize(String(key)); reset(); }}><PickerItem id="5">5</PickerItem><PickerItem id="10">10</PickerItem><PickerItem id="20">20</PickerItem></Picker><Button variant="secondary" isDisabled={currentPage <= 1} onPress={() => setPage(currentPage - 1)}>Sebelumnya</Button><Button variant="secondary" isDisabled={currentPage >= pages} onPress={() => setPage(currentPage + 1)}>Berikutnya</Button></div>
  </div>;
  return <Tabs aria-label="Draft service" selectedKey={service} onSelectionChange={key => { setService(String(key)); setDeleting(undefined); reset(); }} styles={style({ width: "full" })}><TabList>{services.map(item => <Tab id={item} key={item}>{item}</Tab>)}</TabList>{services.map(item => <TabPanel id={item} key={item}>{content}</TabPanel>)}</Tabs>;
}
