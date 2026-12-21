import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Section } from "./odcs.navigation";
import css from "./ODCS.module.css";

const views: Record<Section, [description: string, fields: string[]]> = {
  Overview: ["Ringkasan pekerjaan dan agenda yang relevan untuk role kamu.", ["Pekerjaan aktif", "Perlu perhatian", "Agenda terdekat"]],
  "My Requests": ["Pantau request yang kamu ajukan.", ["Request", "Status", "Target"]],
  Drafts: ["Lanjutkan brief yang masih disiapkan.", ["Judul draft", "Terakhir diubah"]],
  "My Tasks": ["Lihat pekerjaan yang ditugaskan kepadamu.", ["Task", "Status", "Target"]],
  Schedule: ["Lihat agenda produksi dan tenggat pekerjaan.", ["Tanggal", "Agenda", "Penanggung jawab"]],
  "Brief Review": ["Tinjau brief yang menunggu pemeriksaan.", ["Brief", "Pengorder", "Target"]],
  Queue: ["Pantau urutan pekerjaan yang menunggu pengerjaan.", ["Pekerjaan", "Status", "Target"]],
  Revisions: ["Tinjau pekerjaan yang memerlukan revisi.", ["Pekerjaan", "Catatan revisi", "Target"]],
  Shooting: ["Lihat jadwal dan progres pengambilan gambar.", ["Produksi", "Jadwal", "Lokasi"]],
  Editing: ["Pantau progres penyuntingan materi video.", ["Materi", "Editor", "Status"]],
  Scripting: ["Lihat pekerjaan penulisan naskah untuk produksi.", ["Naskah", "Status", "Target"]],
  Timeline: ["Lihat tahapan dan tenggat produksi.", ["Tahap", "Tanggal", "Status"]],
  Storyboard: ["Lihat rencana visual untuk produksi konten.", ["Storyboard", "Status", "Terakhir diubah"]],
  "Team Tasks": ["Pantau pembagian dan progres pekerjaan tim.", ["Task", "Penanggung jawab", "Status"]],
  Reviews: ["Lihat pekerjaan yang menunggu review tim.", ["Pekerjaan", "Reviewer", "Status"]],
  Approvals: ["Lihat pekerjaan yang menunggu persetujuan.", ["Pekerjaan", "Tahap persetujuan", "Status"]],
  Reports: ["Lihat struktur ringkasan operasional ODCS.", ["Periode", "Volume pekerjaan", "Penyelesaian"]],
  Settings: ["Lihat cakupan pengaturan workspace ODCS.", ["Pengaturan", "Cakupan"]],
  "All Requests": ["Lihat daftar request dalam cakupan pengawasan.", ["Request", "Pengorder", "Status"]],
  Production: ["Pantau pekerjaan yang sedang diproduksi.", ["Pekerjaan", "Tahap produksi", "Target"]],
};

export function ODCSSectionPreview({ section }: { section: Section }) {
  const [description, fields] = views[section];

  return (
    <section className={`${css.listPanel} flex flex-col gap-3 p-4`} aria-label={section}>
      <p className={style({ font: "body" })}>{description}</p>
      <ul aria-label="Informasi yang akan ditampilkan" className="flex flex-wrap gap-x-6 gap-y-2">
        {fields.map(field => <li key={field} className={style({ font: "ui" })}>{field}</li>)}
      </ul>
      <p className={style({ font: "detail", color: "neutral-subdued" })}>Pratinjau struktur. Data dan aksi belum tersedia.</p>
    </section>
  );
}
