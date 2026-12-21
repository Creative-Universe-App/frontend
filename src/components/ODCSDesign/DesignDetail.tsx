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
import { categoryLabel, dateLabel, ordererName, referenceLinks, statusLabels, targetLabel, type DesignRequest } from "./design.data";
import css from "./ODCSDesign.module.css";

const full = style({ width: "full" });

export default function DesignDetail({ request, canReview, canEdit, onEdit, onDecision }: {
  request: DesignRequest;
  canReview: boolean;
  canEdit: boolean;
  onEdit: () => void;
  onDecision: (reason?: string) => void;
}) {
  const [reason, setReason] = useState("");
  const { brief, status, versions } = request;

  return (
    <>
      <PageHeader title={brief.title} subtitle={`${request.id} · Versi brief ${versions.length}`}
        headingRowClassName={css.headingRow}
        action={<Badge variant={statusLabels[status].color} fillStyle="subtle">{statusLabels[status].label}</Badge>} />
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
            <div><dt>Kategori</dt><dd>{categoryLabel(brief.category)}</dd></div>
            <div><dt>Pengorder</dt><dd>{ordererName}</dd></div>
            <div><dt>Designer</dt><dd>{brief.designer}</dd></div>
            {status === "queued" && <div><dt>Versi diterima</dt><dd>Versi {versions.length}</dd></div>}
          </dl>
        </aside>
      </div>
      {(canReview || canEdit) && (
        <div className={css.detailActions}>
          {canEdit && <Button variant="accent" onPress={onEdit}>Perbaiki brief</Button>}
          {canReview && (
            <>
              <DialogTrigger onOpenChange={open => { if (!open) setReason(""); }}>
                <Button variant="secondary" fillStyle="outline">Kembalikan brief</Button>
                <Dialog size="S">{({ close }) => (
                  <>
                    <Heading slot="title">Kembalikan brief</Heading>
                    <Content>
                      <TextArea label="Alasan pengembalian" description="Jelaskan apa yang perlu dilengkapi oleh Pengorder."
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
