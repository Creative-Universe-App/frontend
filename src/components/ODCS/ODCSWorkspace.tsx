"use client";

import { useEffect, useState, type FormEvent } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import { Button } from "@react-spectrum/s2/Button";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { SideNavSection } from "@react-spectrum/s2/SideNav";
import { ActionItem, NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { usePrototypeRole } from "@/providers/PrototypeRoleProvider";
import { designApi, type DesignEntry, type DesignPage } from "./odcs.api";
import { navigation, sectionHref, sectionIcons, type NavigationRole } from "./odcs.navigation";
import css from "./ODCS.module.css";

const roles: Record<string, NavigationRole> = {
  member: "client", admin: "client", creative_designer: "design",
  creative_video: "video", creative_video_analyst: "analyst",
  content_creator: "creator", spv: "supervisor", manager: "manager",
};

function designSource(role: NavigationRole, section: string) {
  if (section === "Drafts" && role === "client") return "drafts";
  if (section === "My Requests" || (section === "Overview" && ["client", "design", "supervisor", "manager"].includes(role))) return "requests";
  if (role === "design" && section === "Brief Review") return "requests?status=pending";
  if (role === "design" && section === "My Tasks") return "requests";
  if (role === "design" && section === "Queue") return "requests?status=queued";
}

function message(error: unknown) {
  return error instanceof Error ? error.message : "Permintaan ODCS gagal.";
}

export default function ODCSWorkspace() {
  const { portalRole } = usePrototypeRole();
  const role = portalRole ? roles[portalRole] : undefined;
  return role ? <Workspace key={portalRole} role={role} /> : (
    <Layout variant="header-side" contentLayout="single">
      <ProgressCircle aria-label="Memuat sesi ODCS" isIndeterminate />
    </Layout>
  );
}

function Workspace({ role }: { role: NavigationRole }) {
  const [section, setSection] = useState("Overview");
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
  const supervisorRequests = role === "supervisor" && section === "My Requests";
  const source = supervisorRequests && showSupervisorDrafts ? "drafts" : designSource(role, section);
  const listKey = JSON.stringify([section, source, page, refresh]);
  const list = loaded?.key === listKey ? loaded.data : undefined;
  const canCreate = role === "client" || role === "supervisor";

  useEffect(() => {
    function readSection() {
      const next = Object.values(navigation[role]).flat()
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
  }, [role]);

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

  async function openEntry(id: number) {
    setError("");
    setLoadingEntry(true);
    setSaved(false);
    try {
      const item = await designApi<DesignEntry>(`${source === "drafts" ? "drafts" : "requests"}/${id}`);
      if (source === "drafts") setDraft({ id, revision: item.revision, title: item.title ?? "", brief: item.brief ?? "" });
      else setEntry(item);
    } catch (reason) {
      setError(message(reason));
    } finally {
      setLoadingEntry(false);
    }
  }

  async function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft || saving) return;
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
    <Layout variant="header-side" contentLayout="single" sideNav={{
      label: "Navigasi ODCS",
      width: 208,
      selectedRoute: draft || entry ? null : sectionHref(section),
      topContent: canCreate || role === "manager" ? <ActionItem icon={<Add />} label="New Request"
        isDisabled={!canCreate || saving || loadingEntry || !!draft} onPress={() => {
          setError("");
          setEntry(undefined);
          setSaved(false);
          setDraft({ key: crypto.randomUUID(), title: "", brief: "" });
        }} /> : undefined,
      children: Object.entries(navigation[role]).map(([group, items]) => (
        <SideNavSection key={group} aria-label={group}>
          {group !== "Workspace" && <SideNavSectionDivider label={group.toUpperCase()} />}
          {items.map(label => {
            const Icon = sectionIcons[label];
            return <NavigationItem key={label} id={sectionHref(label)} href={sectionHref(label)} label={label}
              icon={<Icon />} showTooltip isDisabled={saving || loadingEntry} />;
          })}
        </SideNavSection>
      )),
    }}>
      <div className={css.page} lang="id">
        <PageHeader title={draft ? "Draft Design" : entry ? entry.title ?? "Request Design" : section}
          subtitle={role === "manager" ? "Cakupan New Request menunggu konfirmasi." : undefined} />
        {error && <p className={css.notice} role="alert">{error}</p>}
        {loadingEntry ? <ProgressCircle aria-label="Memuat detail" isIndeterminate /> : draft ? (
          <form className="flex flex-col items-start gap-4" onSubmit={saveDraft}>
            <TextField label="Judul" isRequired maxLength={255} value={draft.title} isDisabled={saving}
              onChange={title => { setSaved(false); setDraft({ ...draft, title }); }} />
            <TextArea label="Brief" value={draft.brief} isDisabled={saving}
              onChange={brief => { setSaved(false); setDraft({ ...draft, brief }); }} />
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="accent" isPending={saving}>Simpan draft</Button>
              <Button variant="secondary" isDisabled={saving} onPress={() => { setDraft(undefined); setError(""); }}>Kembali</Button>
            </div>
            {saved && <p role="status">Draft Design #{draft.id} tersimpan.</p>}
          </form>
        ) : entry ? (
          <section className="flex flex-col items-start gap-4">
            <p className="whitespace-pre-wrap">{entry.brief || "Brief kosong."}</p>
            <Button variant="secondary" onPress={() => { setEntry(undefined); setError(""); }}>Kembali</Button>
          </section>
        ) : source ? (
          <section className={css.listPanel} aria-label={section}>
            {supervisorRequests && <Button variant="secondary" onPress={() => {
              setShowSupervisorDrafts(value => !value);
              setError("");
              setPage(1);
            }}>{showSupervisorDrafts ? "Lihat request" : "Lihat draft Design"}</Button>}
            {error ? <Button variant="secondary" onPress={() => { setError(""); setRefresh(value => value + 1); }}>Coba lagi</Button>
              : !list ? <ProgressCircle aria-label="Memuat daftar Design" isIndeterminate />
              : list.data.length === 0 ? <p className={css.empty}>Belum ada data Design.</p>
              : <ul className={css.list}>{list.data.map(row => (
                <li className="flex flex-wrap items-center justify-between gap-3 p-3" key={row.id}>
                  <div><h2>{row.title || "Tanpa judul"}</h2><p>Design #{row.id}{row.status && ` · ${row.status}`}</p></div>
                  <Button variant="secondary" onPress={() => void openEntry(row.id)}>Buka</Button>
                </li>
              ))}</ul>}
            {list && list.last_page > 1 && <div className="flex items-center gap-3 p-3">
              <Button variant="secondary" isDisabled={page === 1} onPress={() => { setPage(page - 1); }}>Sebelumnya</Button>
              <span>{page} / {list.last_page}</span>
              <Button variant="secondary" isDisabled={page === list.last_page} onPress={() => { setPage(page + 1); }}>Berikutnya</Button>
            </div>}
          </section>
        ) : <p>{section} belum terhubung ke API ODCS.</p>}
      </div>
    </Layout>
  );
}
