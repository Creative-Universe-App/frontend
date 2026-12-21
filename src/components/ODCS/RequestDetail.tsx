"use client";

import { useState } from "react";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Badge } from "@react-spectrum/s2/Badge";
import { Button } from "@react-spectrum/s2/Button";
import { ButtonGroup, Content, Dialog, DialogTrigger, Heading } from "@react-spectrum/s2/Dialog";
import { Tabs, Tab, TabList, TabPanel } from "@react-spectrum/s2/Tabs";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { PageHeader } from "@/components/PageHeader";
import { categoryLabel, dateLabel, clientName, referenceLinks, requestStatus, requestTypes, targetLabel, type OdcsRequest } from "./odcs.data";
import css from "./ODCS.module.css";

const full = style({ width: "full" });

export default function RequestDetail({ request, canReview, canEdit, canApproveVideo, onEdit, onDecision, onApproveVideo }: {
  request: OdcsRequest;
  canReview: boolean;
  canEdit: boolean;
  canApproveVideo: boolean;
  onApproveVideo: () => void;
  onEdit: () => void;
  onDecision: (reason?: string) => void;
}) {
  const [reason, setReason] = useState("");
  const { brief, status, versions } = request;

  const config = brief.type ? requestTypes[brief.type] : undefined;
  const badge = requestStatus(request);

  return (
    <>
      <PageHeader title={brief.title} subtitle={`${request.id} · ${config?.label} · Versi brief ${versions.length}`}
        headingRowClassName={css.headingRow}
        action={<Badge variant={badge.color} fillStyle="subtle">{badge.label}</Badge>} />
      {request.returnReason && <p className={css.notice}><strong>Alasan pengembalian</strong> · {request.returnReason}</p>}
      <div className={css.detail}>
        <section className={css.detailMain} aria-label="Brief dan riwayat">
          <Tabs aria-label="Informasi request">
            <TabList><Tab id="brief">Brief aktif</Tab><Tab id="history">Riwayat</Tab></TabList>
            <TabPanel id="brief">
              <div className={css.detailContent}>
                <h2>Uraian brief</h2>
                <p className={css.briefText}>{brief.brief}</p>
                {referenceLinks(brief.references).length > 0 && (
                  <>
                    <h3>Referensi</h3>
                    <ul className={css.references}>{referenceLinks(brief.references).map((link, index) => (
                      <li key={index}><a href={link} target="_blank" rel="noreferrer">{link}</a></li>
                    ))}</ul>
                  </>
                )}
              </div>
            </TabPanel>
            <TabPanel id="history">
              <div className={css.detailContent}>
                <h2>Riwayat aksi</h2>
                <ol className={css.timeline}>{[...request.events].reverse().map((event, index) => (
                  <li key={index}><strong>{event.label}</strong><p>{event.actor} · {dateLabel(event.date)}</p></li>
                ))}</ol>
                <h3>Versi brief</h3>
                {versions.map((version, index) => (
                  <details key={index} className={css.version}>
                    <summary>Versi {index + 1}{index === versions.length - 1 ? " · Aktif" : ""}</summary>
                    <p><strong>{version.title}</strong></p>
                    <p className={css.briefText}>{version.brief}</p>
                    {referenceLinks(version.references).length > 0 && (
                      <ul className={css.references}>{referenceLinks(version.references).map((link, linkIndex) => (
                        <li key={linkIndex}><a href={link} target="_blank" rel="noreferrer">{link}</a></li>
                      ))}</ul>
                    )}
                  </details>
                ))}
              </div>
            </TabPanel>
          </Tabs>
        </section>
        <aside className={css.detailSummary} aria-labelledby="design-summary">
          <h2 id="design-summary">Ringkasan</h2>
          <dl>
            <div><dt>Target</dt><dd>{targetLabel(brief)}</dd></div>
            <div><dt>Kategori</dt><dd>{categoryLabel(brief)}</dd></div>
            <div><dt>Client</dt><dd>{clientName}</dd></div>
            <div><dt>{config?.creativeLabel}</dt><dd>{brief.assignee}</dd></div>
            {brief.type === "video" && (
              <>
                <div><dt>ACC Client</dt><dd>{request.clientApproved ? `Versi ${versions.length}` : "Menunggu"}</dd></div>
                <div><dt>ACC Manager</dt><dd>{status === "queued" ? `Versi ${versions.length}` : "Menunggu"}</dd></div>
              </>
            )}
            {brief.type === "design" && status === "queued" && <div><dt>Versi diterima</dt><dd>Versi {versions.length}</dd></div>}
          </dl>
        </aside>
      </div>
      {(canReview || canEdit || canApproveVideo) && (
        <div className={css.detailActions}>
          {canEdit && <Button variant="accent" onPress={onEdit}>Perbaiki brief</Button>}
          {canApproveVideo && (
            <DialogTrigger>
              <Button variant="accent">ACC Client</Button>
              <AlertDialog title="Setujui brief video?" variant="confirmation" cancelLabel="Batal" primaryActionLabel="ACC Client"
                onPrimaryAction={onApproveVideo}>
                ACC Client berlaku untuk versi {versions.length}. Brief juga memerlukan ACC Manager sebelum pra-produksi.
              </AlertDialog>
            </DialogTrigger>
          )}
          {canReview && (
            <>
              <DialogTrigger onOpenChange={open => { if (!open) setReason(""); }}>
                <Button variant="secondary" fillStyle="outline">Kembalikan brief</Button>
                <Dialog size="S">{({ close }) => (
                  <>
                    <Heading slot="title">Kembalikan brief</Heading>
                    <Content>
                      <TextArea label="Alasan pengembalian" description="Jelaskan apa yang perlu dilengkapi oleh Client."
                        isRequired maxLength={4000} value={reason} onChange={setReason} styles={full} />
                    </Content>
                    <ButtonGroup>
                      <Button variant="secondary" onPress={close}>Batal</Button>
                      <Button variant="accent" isDisabled={!reason.trim()} onPress={() => { close(); onDecision(reason.trim()); }}>Kembalikan brief</Button>
                    </ButtonGroup>
                  </>
                )}</Dialog>
              </DialogTrigger>
              <DialogTrigger>
                <Button variant="accent">ACC brief</Button>
                <AlertDialog title="Terima brief ini?" variant="confirmation" cancelLabel="Batal" primaryActionLabel="ACC brief"
                  onPrimaryAction={() => onDecision()}>
                  Brief versi {versions.length} akan masuk antrean dengan target {targetLabel(brief)}.
                </AlertDialog>
              </DialogTrigger>
            </>
          )}
        </div>
      )}
    </>
  );
}
