"use client";

import { useContext, useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import FileUser from "@react-spectrum/s2/icons/FileUser";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import { CompactSection } from "@/components/SectionHeader";
import Upcoming from "@/components/Home/Upcoming";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { Card } from "@react-spectrum/s2/Card";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { SideNavSection } from "@react-spectrum/s2/SideNav";
import { RouterProvider } from "react-aria-components";
import { ActionItem, NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { SharedSideNavContext } from "@/components/Layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { readPortalRoleHint } from "@/lib/portalSession";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { designApi, type DesignEntry, type DesignPage } from "./odcs.api";
import { navigation, sectionHref, sectionIcons, type NavigationRole, type Section } from "./odcs.navigation";
import { ODCSSectionPreview } from "./ODCSSectionPreview";
import MyRequests from "./MyRequests";
import ClientDrafts from "./ClientDrafts";
import css from "./ODCS.module.css";

const roles: Record<string, NavigationRole> = {
  member: "client", admin: "client", creative_designer: "design",
  creative_video: "video", creative_video_analyst: "analyst",
  content_creator: "creator", spv: "supervisor", manager: "manager",
};

const emptyNavigation: Record<string, Section[]> = {};
const clientSectionCopy = {
  "My Requests": { description: "Pantau dan kelola semua request yang sudah kamu ajukan.", list: "Request saya" },
  Drafts: { description: "Lanjutkan request yang masih kamu siapkan.", list: "Draft saya" },
};

function subscribeToSessionChanges(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

function designSource(role: NavigationRole, section: string) {
  if ((section === "My Requests" && role !== "client") || (section === "Overview" && ["design", "supervisor", "manager"].includes(role))) return "requests";
  if (role === "design" && section === "Brief Review") return "requests?status=pending";
  if (role === "design" && section === "My Tasks") return "requests";
  if (role === "design" && section === "Queue") return "requests?status=queued";
}

function message(error: unknown) {
  return error instanceof Error ? error.message : "Permintaan ODCS gagal.";
}

export default function ODCSWorkspace({ initialPortalRole }: { initialPortalRole: string | null }) {
  const { portalRole } = usePrototypeRole();
  const verifiedRole = portalRole ? roles[portalRole] : undefined;
  const hint = useSyncExternalStore(subscribeToSessionChanges, readPortalRoleHint, () => undefined);
  const initialRole = initialPortalRole ?? hint;
  const role = verifiedRole ?? (portalRole === null && initialRole && Object.hasOwn(roles, initialRole) ? roles[initialRole] : undefined);
  return <Workspace key={role ?? "default"} role={role} verifiedRole={verifiedRole} />;
}

function Workspace({ role, verifiedRole }: { role?: NavigationRole; verifiedRole?: NavigationRole }) {
  const sideNav = useContext(SharedSideNavContext);
  const showNavigationTooltips = sideNav?.isCollapsed === true && !sideNav.isMobile;
  const [section, setSection] = useState<Section>("Overview");
  const [showSupervisorDrafts, setShowSupervisorDrafts] = useState(false);
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [loaded, setLoaded] = useState<{ key: string; data: DesignPage }>();
  const [entry, setEntry] = useState<DesignEntry>();
  const [draft, setDraft] = useState<{ id?: number; revision?: number; key?: string; title: string; brief: string }>();
  const [loadingEntry, setLoadingEntry] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const groups = role ? navigation[role] : emptyNavigation;
  const supervisorRequests = verifiedRole === "supervisor" && section === "My Requests";
  const source = !verifiedRole ? undefined : supervisorRequests && showSupervisorDrafts ? "drafts" : designSource(verifiedRole, section);
  const listKey = JSON.stringify([section, source, page, refresh]);
  const list = loaded?.key === listKey ? loaded.data : undefined;
  const canOpenDraft = role === "client" || role === "supervisor";
  const canSaveDraft = verifiedRole === "client" || verifiedRole === "supervisor";
  const emptyClientOverview = role === "client" && section === "Overview" && !draft && !entry;
  const emptyClientRequests = role === "client" && section === "My Requests" && !draft && !entry;
  const emptyClientDrafts = role === "client" && section === "Drafts" && !draft && !entry;
  const clientCopy = role === "client" && !draft && !entry && Object.hasOwn(clientSectionCopy, section)
    ? clientSectionCopy[section as keyof typeof clientSectionCopy] : undefined;

  useEffect(() => {
    function readSection() {
      const next = Object.values(groups).flat()
        .find(label => sectionHref(label) === window.location.hash) ?? "Overview";
      setSection(next);
      setPage(1);
      setShowSupervisorDrafts(false);
      setEntry(undefined);
      setDraft(undefined);
      setError("");
    }
    const frame = window.requestAnimationFrame(readSection);
    window.addEventListener("hashchange", readSection);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readSection);
    };
  }, [groups]);

  useEffect(() => {
    if (!source) return;
    const controller = new AbortController();
    const [path, query] = source.split("?");
    const params = new URLSearchParams(query);
    params.set("page", String(page));
    void designApi<DesignPage>(`${path}?${params}`, { signal: controller.signal }).then(result => {
      if (!controller.signal.aborted) setLoaded({ key: listKey, data: result });
    }).catch(reason => {
      if (!controller.signal.aborted) setError(message(reason));
    });
    return () => controller.abort();
  }, [source, page, listKey]);

  async function openEntry(id: number, kind: "drafts" | "requests" = source === "drafts" ? "drafts" : "requests") {
    setError("");
    setLoadingEntry(true);
    setSaved(false);
    try {
      const item = await designApi<DesignEntry>(`${kind}/${id}`);
      if (kind === "drafts") setDraft({ id, revision: item.revision, title: item.title ?? "", brief: item.brief ?? "" });
      else setEntry(item);
    } catch (reason) {
      setError(message(reason));
    } finally {
      setLoadingEntry(false);
    }
  }

  async function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSaveDraft || !draft || saving) return;
    setSaving(true);
    setError("");
    try {
      const saved = await designApi<DesignEntry>(draft.id ? `drafts/${draft.id}` : "drafts", {
        method: draft.id ? "PATCH" : "POST",
        body: JSON.stringify({
          title: draft.title, brief: draft.brief, stage: "brief",
          ...(draft.id ? { revision: draft.revision } : { key: draft.key }),
        }),
      });
      setDraft({ id: saved.id, revision: saved.revision, title: saved.title ?? "", brief: saved.brief ?? "" });
      setSaved(true);
      setRefresh(value => value + 1);
    } catch (reason) {
      setError(message(reason));
    } finally {
      setSaving(false);
    }
  }

  return (
    <RouterProvider navigate={href => {
      if (href.startsWith("#odcs-")) window.location.hash = href;
    }}>
    <Layout variant="header-side" contentLayout="single" sideNav={{
      label: "Navigasi ODCS",
      width: 208,
      selectedRoute: !role || draft || entry ? null : sectionHref(section),
      topContent: canOpenDraft || role === "manager" ? <ActionItem icon={<Add />} label="New Request"
        isDisabled={!canOpenDraft || saving || loadingEntry || !!draft} onPress={() => {
          setError("");
          setEntry(undefined);
          setSaved(false);
          setDraft({ key: crypto.randomUUID(), title: "", brief: "" });
        }} /> : undefined,
      children: Object.entries(groups).map(([group, items]) => (
        <SideNavSection key={group} aria-label={group}>
          {group !== "Workspace" && <SideNavSectionDivider label={group.toUpperCase()} />}
          {items.map(label => {
            const Icon = sectionIcons[label];
            return <NavigationItem key={label} id={sectionHref(label)} href={sectionHref(label)} label={label}
              icon={<Icon />} showTooltip={showNavigationTooltips} isDisabled={saving || loadingEntry} />;
          })}
        </SideNavSection>
      )),
    }}>
      <div className={`${css.page} ${css.productPage}${emptyClientOverview || emptyClientRequests || emptyClientDrafts ? ` ${css.clientOverviewPage}` : ""}`} lang="id">
        <PageHeader title={draft ? "Draft Design" : entry ? entry.title ?? "Request Design" : section}
          subtitle={role === "client" && draft ? "Siapkan judul dan brief sebelum melanjutkan request Design."
            : emptyClientOverview ? "Pantau dan kelola request kamu di ODCS." : clientCopy?.description ?? (role === "manager" ? "Cakupan New Request menunggu konfirmasi." : undefined)} />
        {!emptyClientOverview && !emptyClientRequests && !emptyClientDrafts && error && <p className={css.notice} role="alert">{error}</p>}
        {loadingEntry ? <ProgressCircle aria-label="Memuat detail" isIndeterminate /> : draft ? (
          <form className={role === "client" ? `${css.editor} ${css.editorBody}` : "flex flex-col items-start gap-4"} onSubmit={saveDraft}>
            <TextField label="Judul" isRequired maxLength={255} value={draft.title} isDisabled={saving}
              onChange={title => { setSaved(false); setDraft({ ...draft, title }); }} />
            <TextArea label="Brief" value={draft.brief} isDisabled={saving}
              onChange={brief => { setSaved(false); setDraft({ ...draft, brief }); }} />
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="accent" isDisabled={!canSaveDraft} isPending={saving}>Simpan draft</Button>
              <Button variant="secondary" isDisabled={saving} onPress={() => { setDraft(undefined); setError(""); }}>Kembali</Button>
            </div>
            {!verifiedRole && <p role="status">Sesi sedang diverifikasi sebelum draft bisa disimpan.</p>}
            {saved && <p role="status">Draft Design #{draft.id} tersimpan.</p>}
          </form>
        ) : emptyClientRequests ? <MyRequests /> : emptyClientDrafts ? <ClientDrafts /> : emptyClientOverview ? (<>
          <CompactSection headingId="client-summary-heading" title="Summary Matrix">
            <p className={style({ font: "ui-sm", color: "neutral-subdued" })}>Data contoh untuk pratinjau.</p>
            <div className={css.summaryGrid}>
              {[["Total Requests", "24"], ["Active Request", "12"], ["Need Attention", "3"], ["Completed Request", "9"]].map(([label, value]) => (
                <div key={label} className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
                <Card size="L" density="compact" variant="quiet" styles={style({ width: "full", alignSelf: "stretch" })}>
                  <div className={css.summaryCard}>
                    <span className={style({ font: "ui" })}>{label}</span>
                    <span className={style({ font: "heading-xl", color: "neutral" })}>{value}</span>
                    <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>Request</span>
                  </div>
                </Card>
                </div>
              ))}
            </div>
          </CompactSection>
          <CompactSection headingId="odcs-attention-heading" title="Need Attention">
            <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
              <ul className={css.attentionList} aria-labelledby="odcs-attention-heading">
                {[["Brief Corrections", "Revisi brief desain kampanye"], ["Result Reviews", "Review hasil desain katalog"], ["Pending Client Actions", "Konfirmasi penerimaan materi promosi"]].map(([label, description], index) => (
                  <li className={css.attentionRow} key={label}>
                    <span className={css.attentionIcon} aria-hidden="true">{index === 1 ? <ReviewLink /> : <FileUser />}</span>
                    <span className={css.attentionText}>
                      <span className={style({ font: "ui" })}>{label}</span>
                      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CompactSection>
          <div className={css.overviewColumns}>
            <Upcoming id="odcs-upcoming-heading" items={[
              { id: "deliveries", title: "Upcoming Deliveries", description: "Materi promosi", schedule: { day: "24 Des", time: "10.00" } },
              { id: "reviews", title: "Upcoming Reviews", description: "Desain katalog", schedule: { day: "26 Des", time: "14.00" } },
              { id: "deadlines", title: "Approaching Deadlines", description: "Brief desain kampanye", schedule: { day: "29 Des", time: "17.00" } },
            ]} />
            <CompactSection headingId="odcs-distribution-heading" title="Request Distribution">
              <div className={`${css.distributionPanel} ${style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}`}>
                <div className={`${css.distributionChart} ${style({ "--chart-active": { type: "backgroundColor", value: "blue-900" }, "--chart-completed": { type: "backgroundColor", value: "blue-600" }, "--chart-attention": { type: "backgroundColor", value: "blue-300" } })}`} role="img" aria-label="Distribusi status contoh: 12 aktif, 9 selesai, 3 perlu perhatian">
                  <span className={`${css.distributionCenter} ${style({ backgroundColor: "base", font: "ui-sm", color: "neutral-subdued" })}`} aria-hidden="true">24 total</span>
                </div>
                <div className={css.distributionText}>
                  <p className={style({ font: "ui", fontWeight: "medium" })}>Berdasarkan status</p>
                  <ul className={`${css.distributionLegend} ${style({ font: "ui-sm", color: "neutral-subdued" })}`}>
                    <li><span className={style({ backgroundColor: "blue-900" })} />Active · 12</li>
                    <li><span className={style({ backgroundColor: "blue-600" })} />Completed · 9</li>
                    <li><span className={style({ backgroundColor: "blue-300" })} />Need Attention · 3</li>
                  </ul>
                </div>
              </div>
            </CompactSection>
          </div>
          <CompactSection headingId="odcs-deliveries-heading" title="Recent Deliveries">
            <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
              <ul className={css.attentionList} aria-labelledby="odcs-deliveries-heading">
                {[["Desain media sosial", "Materi kampanye akhir tahun · 20 Des"], ["Katalog produk", "Desain katalog digital · 18 Des"], ["Banner promosi", "Materi promosi toko · 15 Des"]].map(([title, description]) => (
                  <li className={css.attentionRow} key={title}>
                    <span className={css.attentionIcon} aria-hidden="true"><FileUser /></span>
                    <span className={css.attentionText}>
                      <span className={style({ font: "ui" })}>{title}</span>
                      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CompactSection>
          <CompactSection headingId="odcs-activity-heading" title="Recent Activity">
            <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
              <ul className={css.attentionList} aria-labelledby="odcs-activity-heading">
                {[
                  ["Status Updates", "Desain katalog masuk tahap review · 21 Des"],
                  ["Brief Approvals", "Brief desain kampanye disetujui · 20 Des"],
                  ["Revisions", "Revisi banner promosi diperbarui · 19 Des"],
                  ["Deliveries", "Desain media sosial diserahkan · 20 Des"],
                ].map(([title, description]) => (
                  <li className={css.attentionRow} key={title}>
                    <span className={css.attentionIcon} aria-hidden="true"><FileUser /></span>
                    <span className={css.attentionText}>
                      <span className={style({ font: "ui" })}>{title}</span>
                      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CompactSection>
          <CompactSection headingId="odcs-draft-summary-heading" title="Draft Request">
            <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
              <ul className={css.attentionList} aria-labelledby="odcs-draft-summary-heading">
                {[
                  ["Desain materi peluncuran", "Draft Design · Diperbarui 21 Des"],
                  ["Konten media sosial", "Draft Design · Diperbarui 19 Des"],
                  ["Banner promosi toko", "Draft Design · Diperbarui 17 Des"],
                ].map(([title, description]) => (
                  <li className={css.attentionRow} key={title}>
                    <span className={css.attentionIcon} aria-hidden="true"><FileUser /></span>
                    <span className={css.attentionText}>
                      <span className={style({ font: "ui" })}>{title}</span>
                      <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CompactSection>
        </>) : !verifiedRole ? <ProgressCircle aria-label="Memuat sesi ODCS" isIndeterminate /> : entry ? (
          <section className="flex flex-col items-start gap-4">
            <p className="whitespace-pre-wrap">{entry.brief || "Brief kosong."}</p>
            <Button variant="secondary" onPress={() => { setEntry(undefined); setError(""); }}>Kembali</Button>
          </section>
        ) : source ? (
          <section className={css.listPanel} aria-label={section}>
            {clientCopy && <div className={css.listToolbar}><h2>{clientCopy.list}</h2></div>}
            {supervisorRequests && <Button variant="secondary" onPress={() => {
              setShowSupervisorDrafts(value => !value);
              setError("");
              setPage(1);
            }}>{showSupervisorDrafts ? "Lihat request" : "Lihat draft Design"}</Button>}
            {error ? <Button variant="secondary" onPress={() => { setError(""); setRefresh(value => value + 1); }}>Coba lagi</Button>
              : !list ? <ProgressCircle aria-label="Memuat daftar Design" isIndeterminate />
              : list.data.length === 0 ? <p className={css.empty}>{clientCopy
                ? section === "Drafts" ? "Belum ada draft Design yang tersimpan." : "Belum ada request Design yang diajukan."
                : "Belum ada data Design."}</p>
              : <ul className={css.list}>{list.data.map(row => (
                <li className={clientCopy ? css.clientListRow + " flex flex-wrap items-center justify-between gap-3" : "flex flex-wrap items-center justify-between gap-3 p-3"} key={row.id}>
                  <div><h2>{row.title || "Tanpa judul"}</h2><p className={clientCopy ? css.clientListMeta : undefined}>Design #{row.id}{row.status && ` · ${row.status}`}</p></div>
                  <Button variant="secondary" onPress={() => void openEntry(row.id)}>Buka</Button>
                </li>
              ))}</ul>}
            {list && list.last_page > 1 && <div className="flex items-center gap-3 p-3">
              <Button variant="secondary" isDisabled={page === 1} onPress={() => { setPage(page - 1); }}>Sebelumnya</Button>
              <span>{page} / {list.last_page}</span>
              <Button variant="secondary" isDisabled={page === list.last_page} onPress={() => { setPage(page + 1); }}>Berikutnya</Button>
            </div>}
          </section>
        ) : <ODCSSectionPreview section={section} />}
      </div>
    </Layout>
    </RouterProvider>
  );
}
