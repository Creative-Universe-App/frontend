"use client";

import { useRef, useState } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { SegmentedControl, SegmentedControlItem } from "@react-spectrum/s2/SegmentedControl";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { emptyRequest, clientName, requestTypes, sampleRequests, type OdcsRequest, type Role } from "./odcs.data";
import Workspace from "./Workspace";
import RequestEditor from "./RequestEditor";
import RequestDetail from "./RequestDetail";
import css from "./ODCS.module.css";

type View = { kind: "workspace" } | { kind: "editor" | "detail"; request: OdcsRequest };

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function ODCSPreview() {
  const [requests, setRequests] = useState(sampleRequests);
  const [role, setRole] = useState<Role>("client");
  const [reviewer, setReviewer] = useState(requestTypes.design.assignees[0]);
  const [view, setView] = useState<View>({ kind: "workspace" });
  const [workspaceTab, setWorkspaceTab] = useState("requests");
  const [notice, setNotice] = useState("");
  const nextId = useRef(107);

  function workspace(message = "") {
    setNotice(message);
    setView({ kind: "workspace" });
  }

  function openRequest(request: OdcsRequest) {
    setNotice("");
    setView({ kind: request.status === "draft" ? "editor" : "detail", request });
  }

  function update(request: OdcsRequest) {
    setRequests(current => current.some(item => item.id === request.id)
      ? current.map(item => item.id === request.id ? request : item)
      : [request, ...current]);
  }

  function save(request: OdcsRequest) {
    update({ ...request, updated: today() });
    setWorkspaceTab("draft");
    workspace("Draft tersimpan dalam pratinjau.");
  }

  function submit(request: OdcsRequest) {
    const updated = today();
    const versions = [...request.versions, request.brief];
    const submitted: OdcsRequest = {
      ...request, updated, versions, status: "pending", returnReason: undefined, clientApproved: false,
      events: [...request.events, {
        label: `Brief versi ${versions.length} dikirim`, actor: clientName, date: updated,
      }],
    };
    update(submitted);
    setWorkspaceTab("requests");
    openRequest(submitted);
    setNotice("Brief dikirim untuk diperiksa.");
  }

  function decide(request: OdcsRequest, reason?: string) {
    if (role !== "design" || request.brief.type !== "design" || reviewer !== request.brief.assignee || request.status !== "pending") return;
    const updated = today();
    const decision: OdcsRequest = {
      ...request, updated, status: reason ? "returned" : "queued", returnReason: reason,
      events: [...request.events, {
        label: reason ? "Brief dikembalikan" : `Brief versi ${request.versions.length} diterima`,
        actor: request.brief.assignee, date: updated,
      }],
    };
    update(decision);
    setWorkspaceTab(reason ? "pending" : "queued");
    openRequest(decision);
  }

  function approveVideo(request: OdcsRequest) {
    if (role !== "client" || request.brief.type !== "video" || request.status !== "pending" || request.clientApproved) return;
    const updated = today();
    const approved = {
      ...request, updated, clientApproved: true,
      events: [...request.events, {
        label: `ACC Client untuk brief versi ${request.versions.length}`, actor: clientName, date: updated,
      }],
    };
    update(approved);
    openRequest(approved);
    setNotice("ACC Client tercatat. Brief menunggu ACC Manager.");
  }

  function changeRole(nextRole: Role) {
    setRole(nextRole);
    setWorkspaceTab(nextRole === "client" ? "requests" : "pending");
    const matchesDetail = view.kind === "detail" && view.request.brief.type === nextRole;
    if (nextRole !== "client") {
      setReviewer(matchesDetail ? view.request.brief.assignee : requestTypes[nextRole].assignees[0]);
    }
    if (view.kind === "editor" || (view.kind === "detail" && nextRole !== "client" && !matchesDetail)) {
      workspace();
    } else {
      setNotice("");
    }
  }

  return (
    <Layout variant="header-only" contentLayout="single">
      <div className={css.page} lang="id">
        <div className={css.context}>
          {view.kind === "workspace" ? <span>ODCS</span> : (
            <Button variant="secondary" fillStyle="outline" size="S" onPress={() => workspace()}>
              <ChevronLeft /><span>Workspace ODCS</span>
            </Button>
          )}
          <div className={css.reviewControls}>
            <span className={css.previewNote}>Pratinjau · Data simulasi</span>
            <SegmentedControl aria-label="Peran pratinjau" selectedKey={role} onSelectionChange={key => changeRole(key as Role)}>
              <SegmentedControlItem id="client">Client</SegmentedControlItem>
              <SegmentedControlItem id="design">Creative Designer</SegmentedControlItem>
              <SegmentedControlItem id="video">Creative Video</SegmentedControlItem>
            </SegmentedControl>
            {role !== "client" && (
              <Picker aria-label={requestTypes[role].creativeLabel} size="S" selectedKey={reviewer}
                onSelectionChange={key => { setReviewer(String(key)); workspace(); }}>
                {requestTypes[role].assignees.map(assignee => <PickerItem key={assignee} id={assignee}>{assignee}</PickerItem>)}
              </Picker>
            )}
          </div>
        </div>
        {notice && <p className={css.notice} role="status">{notice}</p>}
        {view.kind === "workspace" && (
          <>
            <PageHeader
              className={css.workspaceHeader}
              title="ODCS"
              subtitle={role === "client" ? "Buat dan pantau request creative." : "Lihat brief yang ditugaskan dan pekerjaan dalam antrean."}
              headingRowClassName={css.headingRow}
              action={role === "client" && <Button variant="accent" onPress={() => openRequest(emptyRequest(`ODCS-${nextId.current++}`, today()))}><Add /><span>Buat request</span></Button>}
            />
            <Workspace key={role} role={role} selectedTab={workspaceTab} onTabChange={setWorkspaceTab}
              requests={role === "client" ? requests : requests.filter(request => request.brief.type === role && request.brief.assignee === reviewer)}
              onOpen={openRequest} />
          </>
        )}
        {view.kind === "editor" && <RequestEditor key={view.request.id} request={view.request} onSave={save} onSubmit={submit} />}
        {view.kind === "detail" && (
          <RequestDetail key={view.request.id} request={view.request}
            canReview={role === "design" && view.request.brief.type === "design" && reviewer === view.request.brief.assignee && view.request.status === "pending"}
            canApproveVideo={role === "client" && view.request.brief.type === "video" && view.request.status === "pending" && !view.request.clientApproved}
            onApproveVideo={() => approveVideo(view.request)}
            canEdit={role === "client" && view.request.status === "returned"}
            onEdit={() => { setNotice(""); setView({ kind: "editor", request: view.request }); }}
            onDecision={reason => decide(view.request, reason)}
          />
        )}
      </div>
    </Layout>
  );
}
