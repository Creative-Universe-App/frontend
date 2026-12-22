"use client";

import { useState } from "react";
import { Tabs, Tab, TabList, TabPanel } from "@react-spectrum/s2/Tabs";
import { SearchField } from "@react-spectrum/s2/SearchField";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Menu, MenuItem as SortItem, MenuTrigger } from "@react-spectrum/s2/Menu";
import { DatePicker } from "@react-spectrum/s2/DatePicker";
import { Meter } from "@react-spectrum/s2/Meter";
import { parseDate } from "@internationalized/date";
import Filter from "@react-spectrum/s2/icons/Filter";
import Sort from "@react-spectrum/s2/icons/Sort";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { InformationTable } from "@/components/InformationTable";
import layout from "./ClientCollection.module.css";
import css from "./ClientDrafts.module.css";
import CollectionPagination from "./CollectionPagination";
import { clientDraftExamples, draftCompleteness, draftDate, type ClientDraft } from "./clientDrafts.data";


const services = ["All", "Design", "Video", "Photo"];
const categories = ["Campaign", "Product", "Event", "Promotion"];
const columns = ["Request Name", "Type", "Category", "Completeness", "Created Date", "Last Updated", "Actions"].map(label => ({ id: label, label, isAction: label === "Actions" }));
const fullWidth = style({ width: "full", minWidth: 0 });

function MobileDraftItem({ draft, onEdit, onDelete }: { draft: ClientDraft; onEdit: (draft: ClientDraft) => void; onDelete: (draft: ClientDraft) => void }) {
  return <li className={css.mobileDraftItem}>
    <div className={css.mobileDraftHeader}>
      <div className={css.mobileDraftIdentity}>
        <span className={style({ font: "ui", fontWeight: "medium" })}>{draft.name}</span>
        <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{draft.type} · {draft.category}</span>
      </div>
      <ActionMenu size="S" isQuiet aria-label={`Actions for ${draft.name}`}><MenuItem id="delete" onAction={() => onDelete(draft)}>Delete Draft</MenuItem></ActionMenu>
    </div>
    <Meter label="Completeness" aria-label={`Completeness: ${draft.name}`} value={draftCompleteness(draft)} size="S" styles={fullWidth} />
    <div className={css.mobileDraftFooter}>
      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>Updated {draftDate(draft.updated)}</span>
      <Button variant="secondary" size="S" onPress={() => onEdit(draft)}>Continue Editing</Button>
    </div>
  </li>;
}

export default function ClientDrafts({ initialDraftId }: { initialDraftId?: string }) {
  const [drafts, setDrafts] = useState(clientDraftExamples);
  const [service, setService] = useState("All");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [complete, setComplete] = useState("All");
  const [from, setFrom] = useState("");
  const [until, setUntil] = useState("");
  const [sort, setSort] = useState("updated");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [editing, setEditing] = useState<ClientDraft | undefined>(() => {
    const draft = clientDraftExamples.find(item => item.id === initialDraftId);
    return draft ? { ...draft } : undefined;
  });
  const [deleting, setDeleting] = useState<ClientDraft>();
  const [saved, setSaved] = useState(false);
  const reset = () => setPage(1);
  const filtered = drafts.filter(draft => (service === "All" || draft.type === service) && (category === "All" || draft.category === category) && (complete === "All" || (complete === "Complete" ? draftCompleteness(draft) === 100 : draftCompleteness(draft) < 100)) && (!from || draft.created >= from) && (!until || draft.created <= until) && draft.name.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => sort === "oldest" ? a.created.localeCompare(b.created) : sort === "newest" ? b.created.localeCompare(a.created) : b.updated.localeCompare(a.updated));
  const pages = Math.max(1, Math.ceil(filtered.length / Number(pageSize)));
  const currentPage = Math.min(page, pages);
  const rows = filtered.slice((currentPage - 1) * Number(pageSize), currentPage * Number(pageSize));
  if (editing) return <section className={layout.detail} aria-labelledby="draft-editor-title">
    <Button variant="secondary" onPress={() => { setEditing(undefined); setSaved(false); if (initialDraftId) window.history.replaceState(window.history.state, "", "#odcs-drafts"); }}>Kembali ke Drafts</Button>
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
  const content = <div className={layout.content}>
    <div className={css.mobileToolbar}>
      <SearchField aria-label="Search draft titles" placeholder="Search draft titles" size="M" styles={fullWidth} value={query} onChange={value => { setQuery(value); reset(); }} />
      <div className={css.mobileToolbarControls}>
        <Picker aria-label="Completeness" size="M" styles={fullWidth} selectedKey={complete} onSelectionChange={key => { setComplete(String(key)); reset(); }}><PickerItem id="All">All drafts</PickerItem><PickerItem id="Complete">Complete</PickerItem><PickerItem id="Incomplete">Incomplete</PickerItem></Picker>
        <DialogTrigger><ActionButton size="M" aria-label="Filter drafts"><Filter /></ActionButton>
          <Popover aria-label="Draft filters" placement="bottom start" styles={style({ width: 320, maxWidth: "[calc(100vw - 32px)]" })}>
            <div className={css.filterFields}>
              <Picker label="Category" size="M" styles={fullWidth} selectedKey={category} onSelectionChange={key => { setCategory(String(key)); reset(); }}><PickerItem id="All">All</PickerItem>{categories.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
              <fieldset className={css.dateRange}><legend className={style({ font: "ui-sm", fontWeight: "medium" })}>Created date range</legend>
                <DatePicker label="From" size="M" styles={fullWidth} value={from ? parseDate(from) : null} maxValue={until ? parseDate(until) : undefined} onChange={date => { setFrom(date?.toString() ?? ""); reset(); }} />
                <DatePicker label="Until" size="M" styles={fullWidth} value={until ? parseDate(until) : null} minValue={from ? parseDate(from) : undefined} onChange={date => { setUntil(date?.toString() ?? ""); reset(); }} />
              </fieldset>
              <div className={css.filterActions}><Button variant="secondary" size="M" onPress={() => { setQuery(""); setCategory("All"); setComplete("All"); setFrom(""); setUntil(""); reset(); }}>Reset Filters</Button></div>
            </div>
          </Popover>
        </DialogTrigger>
        <MenuTrigger align="end"><ActionButton size="M" aria-label="Sort drafts"><Sort /></ActionButton>
          <Menu aria-label="Sort drafts" selectionMode="single" disallowEmptySelection selectedKeys={[sort]} onSelectionChange={keys => { const key = Array.from(keys)[0]; if (key) { setSort(String(key)); reset(); } }}><SortItem id="updated">Last Updated</SortItem><SortItem id="newest">Newest</SortItem><SortItem id="oldest">Oldest</SortItem></Menu>
        </MenuTrigger>
      </div>
    </div>
    <div className={css.desktopToolbar}>
    <div className={layout.toolbar}>
      <SearchField aria-label="Search draft titles" placeholder="Search draft titles" value={query} onChange={value => { setQuery(value); reset(); }} />
      <Picker label="Category" selectedKey={category} onSelectionChange={key => { setCategory(String(key)); reset(); }}><PickerItem id="All">All</PickerItem>{categories.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
      <Picker label="Completeness" selectedKey={complete} onSelectionChange={key => { setComplete(String(key)); reset(); }}><PickerItem id="All">All</PickerItem><PickerItem id="Complete">Complete</PickerItem><PickerItem id="Incomplete">Incomplete</PickerItem></Picker>
      <Picker label="Sort" selectedKey={sort} onSelectionChange={key => { setSort(String(key)); reset(); }}><PickerItem id="updated">Last Updated</PickerItem><PickerItem id="newest">Newest</PickerItem><PickerItem id="oldest">Oldest</PickerItem></Picker>
    </div>
    <div className={layout.toolbar}>
      <label className={style({ font: "ui-sm" })}>Created from <input className={layout.dateInput} type="date" value={from} max={until || undefined} onChange={event => { setFrom(event.target.value); reset(); }} /></label>
      <label className={style({ font: "ui-sm" })}>Created until <input className={layout.dateInput} type="date" value={until} min={from || undefined} onChange={event => { setUntil(event.target.value); reset(); }} /></label>
      <Button variant="secondary" onPress={() => { setQuery(""); setCategory("All"); setComplete("All"); setFrom(""); setUntil(""); reset(); }}>Reset filters</Button>
    </div>
    </div>
    {deleting && <section className={layout.preview} role="alert" aria-label="Konfirmasi hapus draft contoh"><p className={style({ font: "body" })}>Hapus draft contoh “{deleting.name}”? Perubahan hanya berlaku di halaman ini.</p><div className={layout.toolbar}><Button variant="negative" onPress={() => { setDrafts(current => current.filter(draft => draft.id !== deleting.id)); setDeleting(undefined); }}>Hapus draft contoh</Button><Button variant="secondary" onPress={() => setDeleting(undefined)}>Batal</Button></div></section>}
    {rows.length ? <><div className={css.desktopCollection}><InformationTable label="Draft collection" columns={columns} showMobileLabels rows={rows.map(draft => ({ id: draft.id, cells: {
      "Request Name": draft.name, Type: draft.type, Category: draft.category, Completeness: `${draftCompleteness(draft)}%`, "Created Date": draftDate(draft.created), "Last Updated": draftDate(draft.updated), Actions: <div className={css.draftActions}><Button variant="secondary" size="S" onPress={() => setEditing({ ...draft })}>Continue Editing</Button><ActionMenu isQuiet aria-label={`Actions for ${draft.name}`}><MenuItem id="delete" onAction={() => setDeleting(draft)}>Delete Draft</MenuItem></ActionMenu></div>,
    } }))} /></div><ul aria-label="Draft collection" className={`${css.mobileDraftList} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>{rows.map(draft => <MobileDraftItem key={draft.id} draft={draft} onEdit={item => setEditing({ ...item })} onDelete={setDeleting} />)}</ul></> : <p role="status" className={style({ font: "body" })}>Tidak ada draft yang cocok dengan filter.</p>}
    <CollectionPagination compactMobile count={filtered.length} itemLabel="draft" currentPage={currentPage} totalPages={pages}
      pageSize={pageSize} onPageChange={setPage} onPageSizeChange={size => { setPageSize(size); reset(); }} />
  </div>;
  return <Tabs aria-label="Draft service" selectedKey={service} onSelectionChange={key => { setService(String(key)); setDeleting(undefined); reset(); }} styles={style({ width: "full" })}><TabList>{services.map(item => <Tab id={item} key={item}>{item}</Tab>)}</TabList>{services.map(item => <TabPanel id={item} key={item}>{content}</TabPanel>)}</Tabs>;
}
