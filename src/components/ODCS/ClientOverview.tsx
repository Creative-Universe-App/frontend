import type { ReactNode } from "react";
import { ActionButton, ActionButtonGroup } from "@react-spectrum/s2/ActionButtonGroup";
import { Button } from "@react-spectrum/s2/Button";
import { Card, Text as CardText } from "@react-spectrum/s2/Card";
import { Content, Heading, InlineAlert } from "@react-spectrum/s2/InlineAlert";
import { Link } from "@react-spectrum/s2/Link";
import { ListView, ListViewItem, Text } from "@react-spectrum/s2/ListView";
import { ProgressCircle } from "@react-spectrum/s2/ProgressCircle";
import { StatusLight } from "@react-spectrum/s2/StatusLight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { loadAttentionRequests, loadLatestDraft, useOverviewResource, type OverviewResource } from "./clientOverview.data";
import { sectionHref } from "./odcs.navigation";

interface ClientOverviewProps {
  isVerified: boolean;
  onResumeDraft: (id: number) => void;
  onOpenRequest: (id: number) => void;
}

type ClientActivityProps = Omit<ClientOverviewProps, "isVerified">;

const body = style({ font: "body-sm", color: "gray-700" });

function OverviewCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card size="L" styles={style({ width: "full" })}>
      <div className="flex min-w-0 flex-col items-start gap-3">
        <h3><CardText slot="title">{title}</CardText></h3>
        {children}
      </div>
    </Card>
  );
}

function ResourceContent<T>({ resource, label, onRetry, children }: {
  resource: OverviewResource<T>;
  label: string;
  onRetry: () => void;
  children: (data: T) => ReactNode;
}) {
  if (resource.state === "loading") return <ProgressCircle aria-label={`Memuat ${label}`} isIndeterminate />;
  if (resource.state === "error") return (
    <div className="flex flex-col items-start gap-2">
      <InlineAlert variant="negative">
        <Heading level={3}>Gagal memuat {label}</Heading>
        <Content>{resource.message}</Content>
      </InlineAlert>
      <Button variant="secondary" size="S" onPress={onRetry}>Muat ulang {label}</Button>
    </div>
  );
  return children(resource.data);
}

function ClientActivity({ onResumeDraft, onOpenRequest }: ClientActivityProps) {
  const drafts = useOverviewResource(loadLatestDraft);
  const requests = useOverviewResource(loadAttentionRequests);

  return (
    <>
      <section className="flex min-w-0 flex-col items-start gap-3" aria-labelledby="client-overview-draft">
        <h2 id="client-overview-draft">Draft Design terakhir</h2>
        <ResourceContent resource={drafts.resource} label="draft Design" onRetry={drafts.retry}>
          {draft => draft ? (
            <div className="flex min-w-0 flex-col items-start gap-2">
              <p className={body}>{draft.title || "Tanpa judul"}</p>
              <Button variant="secondary" onPress={() => onResumeDraft(draft.id)}>Lanjutkan draft</Button>
            </div>
          ) : <p className={body} role="status">Belum ada draft Design yang tersimpan.</p>}
        </ResourceContent>
        <Link href={sectionHref("Drafts")} isStandalone>Buka Drafts</Link>
      </section>
      <section className="flex min-w-0 flex-col gap-3" aria-labelledby="client-overview-attention">
        <h2 id="client-overview-attention">Request Design yang perlu perhatian</h2>
        <p className={body}>Hingga enam request terbaru dengan brief dikembalikan atau pada tahap review Pengorder. Kamu bisa membuka detail brief. Kirim ulang brief, review hasil, dan konfirmasi penerimaan belum terhubung.</p>
        <ResourceContent resource={requests.resource} label="ringkasan request" onRetry={requests.retry}>
          {rows => rows.length === 0 ? (
            <p className={body} role="status">Tidak ada request Design milikmu dengan brief dikembalikan atau pada tahap review Pengorder.</p>
          ) : (
            <ListView aria-labelledby="client-overview-attention" items={rows} selectionMode="none" overflowMode="wrap">
              {row => (
                <ListViewItem id={row.id} textValue={`${row.title}, Design #${row.id}, ${row.label}`}>
                  <Text slot="label">{row.title}</Text>
                  <Text slot="description">Design #{row.id} · {row.label}</Text>
                  <ActionButtonGroup aria-label={`Tindakan Design #${row.id}`}>
                    <ActionButton aria-label={`Buka detail Design #${row.id}`} onPress={() => onOpenRequest(row.id)}>Detail</ActionButton>
                  </ActionButtonGroup>
                </ListViewItem>
              )}
            </ListView>
          )}
        </ResourceContent>
        <div><Link href={sectionHref("My Requests")} isStandalone>Buka My Requests</Link></div>
      </section>
    </>
  );
}

export function ClientOverview({ isVerified, onResumeDraft, onOpenRequest }: ClientOverviewProps) {
  return (
    <>
      <section className="flex min-w-0 flex-col gap-3" aria-labelledby="client-overview-start">
        <h2 id="client-overview-start">Mulai request</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3">
          <OverviewCard title="Design">
            <StatusLight variant="positive">Editor draft tersedia</StatusLight>
            <p className={body}>Pilih New Request di navigasi ODCS. Siapkan judul, tujuan, dan kebutuhan desain di brief, lalu simpan sebagai draft.</p>
            <p className={body}>Pengiriman brief belum terhubung di ODCS.</p>
          </OverviewCard>
          <OverviewCard title="Produksi (Video dan Foto)">
            <StatusLight variant="neutral">Belum terhubung</StatusLight>
            <p className={body}>Siapkan tujuan, jenis kebutuhan (video atau foto), hasil yang diharapkan, dan referensi. Pengajuan serta pemantauan Produksi belum tersedia di ODCS.</p>
          </OverviewCard>
        </div>
      </section>
      {isVerified ? <ClientActivity onResumeDraft={onResumeDraft} onOpenRequest={onOpenRequest} /> : (
        <ProgressCircle aria-label="Memverifikasi sesi untuk memuat draft dan request Design" isIndeterminate />
      )}
    </>
  );
}
