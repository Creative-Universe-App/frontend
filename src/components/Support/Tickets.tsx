import { Button } from "@react-spectrum/s2/Button";
import File from "@react-spectrum/s2/icons/File";
import { SettingsSection } from "@/components/SettingsSection";
import { InformationList } from "@/components/InformationList";
import { body, subtle } from "./support.styles";
import type { Ticket } from "./support.types";
import css from "./Tickets.module.css";

interface TicketsProps {
  tickets: Ticket[];
  selected?: Ticket;
  onSelect: (id: string | null) => void;
  onReport: () => void;
}

export default function Tickets({ tickets, selected, onSelect, onReport }: TicketsProps) {
  return (
    <SettingsSection
      title={selected ? "Detail tiket" : "Tiket saya"}
      description={selected ? "Periksa ringkasan dan perkembangan laporan Anda." : "Lihat laporan yang Anda buat dan status penanganannya."}
    >
      {selected ? (
        <>
          <InformationList label="Detail tiket" items={[
            { id: "id", label: "Nomor tiket", value: selected.id },
            { id: "summary", label: "Ringkasan", value: selected.summary },
            { id: "feature", label: "Fitur", value: selected.feature },
            { id: "status", label: "Status", value: "Masuk" },
            { id: "assignee", label: "Penanggung jawab", value: "Belum ditugaskan" },
            { id: "description", label: "Deskripsi", value: selected.description },
            ...(selected.steps ? [{ id: "steps", label: "Langkah kejadian", value: selected.steps }] : []),
            ...(selected.attachment ? [{ id: "attachment", label: "Bukti", value: selected.attachment }] : []),
          ]} />
          <p className={subtle}>Tiket contoh ini tidak dikirim dan hanya tersedia selama halaman terbuka.</p>
          <div><Button variant="secondary" onPress={() => onSelect(null)}>Kembali ke tiket saya</Button></div>
        </>
      ) : tickets.length ? (
        <InformationList label="Tiket saya" items={tickets.map(ticket => ({
          id: ticket.id,
          label: ticket.id,
          value: <span>{ticket.summary} · Masuk</span>,
          action: <Button variant="secondary" fillStyle="outline" onPress={() => onSelect(ticket.id)}>Lihat detail</Button>,
        }))} />
      ) : (
        <div className={css.empty}>
          <File />
          <p className={body}>Belum ada tiket.</p>
          <p className={subtle}>Laporan yang Anda buat akan muncul di sini.</p>
          <Button variant="secondary" fillStyle="outline" onPress={onReport}>Laporkan kendala</Button>
        </div>
      )}
    </SettingsSection>
  );
}
