"use client";

import { useRef, useState } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { SegmentedControl, SegmentedControlItem } from "@react-spectrum/s2/SegmentedControl";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { designers, emptyRequest, ordererName, sampleRequests, type DesignRequest, type DesignRole } from "./design.data";
import DesignWorkspace from "./DesignWorkspace";
import DesignEditor from "./DesignEditor";
import DesignDetail from "./DesignDetail";
import css from "./ODCSDesign.module.css";

type View = { kind: "workspace" } | { kind: "editor" | "detail"; request: DesignRequest };

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function ODCSDesignPreview() {
  const [requests, setRequests] = useState(sampleRequests);
  const [role, setRole] = useState<DesignRole>("orderer");
  const [reviewer, setReviewer] = useState(designers[0]);
  const [view, setView] = useState<View>({ kind: "workspace" });
  const [workspaceTab, setWorkspaceTab] = useState("requests");
  const [notice, setNotice] = useState("");
  const nextId = useRef(105);

  function workspace(message = "") {
    setNotice(message);
    setView({ kind: "workspace" });
  }

  function openRequest(request: DesignRequest) {
    setNotice("");
    setView({ kind: request.status === "draft" ? "editor" : "detail", request });
  }

  function update(request: DesignRequest) {
    setRequests(current => current.some(item => item.id === request.id)
      ? current.map(item => item.id === request.id ? request : item)
      : [request, ...current]);
  }

  function save(request: DesignRequest) {
    update({ ...request, updated: today() });
    setWorkspaceTab("draft");
    workspace("Draft tersimpan dalam pratinjau.");
  }

  function submit(request: DesignRequest) {
    const updated = today();
    const versions = [...request.versions, request.brief];
    const submitted: DesignRequest = {
      ...request, updated, versions, status: "pending", returnReason: undefined,
      events: [...request.events, {
        label: `Brief versi ${versions.length} dikirim`, actor: ordererName, date: updated,
      }],
    };
    update(submitted);
    setWorkspaceTab("requests");
    openRequest(submitted);
    setNotice("Brief dikirim untuk diperiksa.");
  }

  function decide(request: DesignRequest, reason?: string) {
    if (role !== "designer" || reviewer !== request.brief.designer || request.status !== "pending") return;
    const updated = today();
    const decision: DesignRequest = {
      ...request, updated, status: reason ? "returned" : "queued", returnReason: reason,
      events: [...request.events, {
        label: reason ? "Brief dikembalikan" : `Brief versi ${request.versions.length} diterima`,
        actor: request.brief.designer, date: updated,
      }],
    };
    update(decision);
    setWorkspaceTab(reason ? "pending" : "queued");
    openRequest(decision);
  }

  return (
    <Layout variant="header-only" contentLayout="single">
      <div className={css.page} lang="id">
        <div className={css.context}>
          {view.kind === "workspace" ? <span>ODCS / Design</span> : (
            <Button variant="secondary" fillStyle="outline" size="S" onPress={() => workspace()}>
              <ChevronLeft /><span>Workspace Design</span>
            </Button>
          )}
          <div className={css.reviewControls}>
            <span className={css.previewNote}>Pratinjau · Data simulasi</span>
            <SegmentedControl aria-label="Peran pratinjau" selectedKey={role} onSelectionChange={key => {
              setRole(key === "designer" ? "designer" : "orderer");
              setWorkspaceTab(key === "designer" ? "pending" : "requests");
              if (key === "designer" && view.kind === "detail") setReviewer(view.request.brief.designer);
              if (view.kind === "editor") workspace();
              else setNotice("");
            }}>
              <SegmentedControlItem id="orderer">Pengorder</SegmentedControlItem>
              <SegmentedControlItem id="designer">Designer</SegmentedControlItem>
            </SegmentedControl>
            {role === "designer" && (
              <Picker aria-label="Designer pratinjau" size="S" selectedKey={reviewer}
                onSelectionChange={key => { setReviewer(String(key)); workspace(); }}>
                {designers.map(designer => <PickerItem key={designer} id={designer}>{designer}</PickerItem>)}
              </Picker>
            )}
          </div>
        </div>
        {notice && <p className={css.notice} role="status">{notice}</p>}
        {view.kind === "workspace" && (
          <>
            <PageHeader
              className={css.workspaceHeader}
              title="ODCS Design"
              subtitle={role === "orderer" ? "Susun dan pantau request desain internal." : "Periksa brief dan lihat pekerjaan yang masuk antrean."}
              headingRowClassName={css.headingRow}
              action={role === "orderer" && <Button variant="accent" onPress={() => openRequest(emptyRequest(`DSG-${nextId.current++}`, today()))}><Add /><span>Buat request</span></Button>}
            />
            <DesignWorkspace key={role} role={role} selectedTab={workspaceTab} onTabChange={setWorkspaceTab}
              requests={role === "designer" ? requests.filter(request => request.brief.designer === reviewer) : requests}
              onOpen={openRequest} />
          </>
        )}
        {view.kind === "editor" && <DesignEditor key={view.request.id} request={view.request} onSave={save} onSubmit={submit} />}
        {view.kind === "detail" && (
          <DesignDetail key={view.request.id} request={view.request}
            canReview={role === "designer" && reviewer === view.request.brief.designer && view.request.status === "pending"}
            canEdit={role === "orderer" && view.request.status === "returned"}
            onEdit={() => { setNotice(""); setView({ kind: "editor", request: view.request }); }}
            onDecision={reason => decide(view.request, reason)}
          />
        )}
      </div>
    </Layout>
  );
}
