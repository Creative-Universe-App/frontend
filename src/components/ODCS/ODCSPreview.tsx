"use client";

import { useEffect, useRef, useState } from "react";
import Add from "@react-spectrum/s2/icons/Add";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { SideNavSection } from "@react-spectrum/s2/SideNav";
import { ActionItem, NavigationItem, SideNavSectionDivider } from "@/components/AppSideNav";
import { getSectionTab, getWorkspaceRole, navigation, roleLabels, sectionHref, type NavigationRole } from "./odcs.navigation";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { emptyRequest, clientName, requestTypes, sampleRequests, type OdcsRequest } from "./odcs.data";
import Workspace from "./Workspace";
import RequestEditor from "./RequestEditor";
import RequestDetail from "./RequestDetail";
import css from "./ODCS.module.css";

type View = { kind: "workspace" } | { kind: "editor" | "detail"; request: OdcsRequest };

function today() {
  return new Date().toISOString().slice(0, 10);
}

export default function ODCSPreview({ canCreateDesignTask = false }: { canCreateDesignTask?: boolean }) {
  const [requests, setRequests] = useState(sampleRequests);
  const [role, setRole] = useState<NavigationRole>("client");
  const [reviewer, setReviewer] = useState(requestTypes.design.assignees[0]);
  const [view, setView] = useState<View>({ kind: "workspace" });
  const [workspaceTab, setWorkspaceTab] = useState("requests");
  const [notice, setNotice] = useState("");
  const nextId = useRef(107);
  const [section, setSection] = useState("Overview");
  const workspaceRole = getWorkspaceRole(role);
  const reviewRole = role === "design" || role === "video" ? role : undefined;
  const sectionTab = getSectionTab(role, section);
  const showWorkspace = section === "Overview" || sectionTab;

  useEffect(() => {
    function readSection() {
      const nextSection = Object.values(navigation[role]).flat()
        .find(label => sectionHref(label) === window.location.hash);
      setSection(nextSection ?? "Overview");
      setNotice("");
      setView({ kind: "workspace" });
    }

    const frame = window.requestAnimationFrame(() => {
      if (window.location.hash && window.location.hash !== sectionHref("Overview")) readSection();
    });
    window.addEventListener("hashchange", readSection);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readSection);
    };
  }, [role]);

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
    if (section !== "Overview" && section !== "Drafts") {
      window.history.replaceState(null, "", sectionHref("Overview"));
      setSection("Overview");
    }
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

  function changeRole(nextRole: NavigationRole) {
    setRole(nextRole);
    setSection("Overview");
    window.history.replaceState(null, "", sectionHref("Overview"));
    setWorkspaceTab(nextRole === "design" || nextRole === "video" ? "pending" : "requests");
    const matchesDetail = view.kind === "detail" && view.request.brief.type === nextRole;
    if (nextRole === "design" || nextRole === "video") {
      setReviewer(matchesDetail ? view.request.brief.assignee : requestTypes[nextRole].assignees[0]);
    }
    if (view.kind === "editor" || (view.kind === "detail" && nextRole !== "client" && !matchesDetail)) {
      workspace();
    } else {
      setNotice("");
    }
  }

  function startRequest() {
    const request = emptyRequest(`ODCS-${nextId.current++}`, today());
    if (role === "supervisor") request.brief.type = "design";
    openRequest(request);
  }

  const navigationAction = role === "client" || role === "supervisor" || role === "manager"
    ? <ActionItem icon={<Add />} label="New Request" isDisabled={role === "manager"} onPress={startRequest} />
    : role === "design" && canCreateDesignTask
      ? <ActionItem icon={<Add />} label="New Task" onPress={() => workspace("Form New Task belum tersedia dalam pratinjau.")} />
      : undefined;

  return (
    <Layout variant="header-side" contentLayout="single" sideNav={{
      label: "Navigasi ODCS",
      stateControl: "hamburger",
      minimizedStyle: "full",
      selectedRoute: view.kind === "workspace" ? sectionHref(section) : null,
      topContent: navigationAction,
      children: Object.entries(navigation[role]).map(([group, items]) => (
        <SideNavSection key={group} aria-label={group}>
          <SideNavSectionDivider label={group.toUpperCase()} />
          {items.map(label => <NavigationItem key={label} id={sectionHref(label)} href={sectionHref(label)} label={label} />)}
        </SideNavSection>
      )),
    }}>
      <div className={css.page} lang="id" id={sectionHref(section).slice(1)}>
        <div className={css.context}>
          {view.kind === "workspace" ? <span>ODCS</span> : (
            <Button variant="secondary" fillStyle="outline" size="S" onPress={() => workspace()}>
              <ChevronLeft /><span>Workspace ODCS</span>
            </Button>
          )}
          <div className={css.reviewControls}>
            <span className={css.previewNote}>Pratinjau · Data simulasi</span>
            <Picker aria-label="Peran pratinjau" size="S" selectedKey={role} onSelectionChange={key => {
              if (key != null && Object.hasOwn(roleLabels, key)) changeRole(key as NavigationRole);
            }}>
              {Object.entries(roleLabels).map(([id, label]) => <PickerItem key={id} id={id}>{label}</PickerItem>)}
            </Picker>
            {reviewRole && (
              <Picker aria-label={requestTypes[reviewRole].creativeLabel} size="S" selectedKey={reviewer}
                onSelectionChange={key => { setReviewer(String(key)); workspace(); }}>
                {requestTypes[reviewRole].assignees.map(assignee => <PickerItem key={assignee} id={assignee}>{assignee}</PickerItem>)}
              </Picker>
            )}
          </div>
        </div>
        {notice && <p className={css.notice} role="status">{notice}</p>}
        {view.kind === "workspace" && (
          <>
            <PageHeader
              className={css.workspaceHeader}
              title={section}
              subtitle={role === "manager" ? "Cakupan New Request menunggu konfirmasi." : undefined}
              headingRowClassName={css.headingRow}
            />
            {workspaceRole && showWorkspace ? (
              <Workspace key={role} role={workspaceRole} selectedTab={sectionTab ?? workspaceTab} onTabChange={setWorkspaceTab}
                fixedTab={sectionTab}
                requests={reviewRole ? requests.filter(request => request.brief.type === reviewRole && request.brief.assignee === reviewer)
                  : role === "supervisor" ? requests.filter(request => request.brief.type === "design") : requests}
                onOpen={openRequest} />
            ) : <p className={css.empty}>Konten {section} belum tersedia dalam pratinjau.</p>}
          </>
        )}
        {view.kind === "editor" && <RequestEditor key={view.request.id} request={view.request} designOnly={role === "supervisor"} onSave={save} onSubmit={submit} />}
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
