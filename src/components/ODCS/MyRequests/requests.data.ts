import type { ClientRequest } from "./requests.types";

export const requests: readonly ClientRequest[] = [
  { id: "REQ-024", name: "Desain kampanye akhir tahun", type: "Design", assignee: "Rina Putri", status: "Active", needsAttention: true, workflowStatus: "Brief dikembalikan", submitted: "2026-12-08", target: "2026-12-29", updated: "2026-12-21", brief: "Materi desain untuk kampanye akhir tahun." },
  { id: "REQ-023", name: "Video profil produk", type: "Video", assignee: "Dimas Pratama", status: "Active", needsAttention: true, workflowStatus: "Menunggu Tindak Lanjut Pengorder", submitted: "2026-12-07", target: "2026-12-30", updated: "2026-12-20", brief: "Video pengenalan produk untuk kanal digital." },
  { id: "REQ-022", name: "Foto katalog produk", type: "Photo", assignee: "Nadia Sari", status: "Completed", workflowStatus: "Selesai", submitted: "2026-11-30", target: "2026-12-18", updated: "2026-12-18", brief: "Foto produk untuk katalog digital." },
  { id: "REQ-021", name: "Banner promosi toko", type: "Design", assignee: "Rina Putri", status: "Cancelled", workflowStatus: "Batal", submitted: "2026-11-27", target: "2026-12-17", updated: "2026-12-15", brief: "Banner promosi untuk toko." },
  { id: "REQ-020", name: "Konten media sosial", type: "Design", assignee: "Belum ditugaskan", status: "Active", workflowStatus: "Menunggu Pemeriksaan Brief", submitted: "2026-11-25", target: "2027-01-05", updated: "2026-12-14", brief: "Paket konten media sosial untuk peluncuran." },
  { id: "REQ-019", name: "Video acara internal", type: "Video", assignee: "Dimas Pratama", status: "Completed", workflowStatus: "Selesai", submitted: "2026-11-20", target: "2026-12-10", updated: "2026-12-10", brief: "Dokumentasi acara internal." },
  { id: "REQ-018", name: "Foto materi promosi", type: "Photo", assignee: "Nadia Sari", status: "Active", needsAttention: true, workflowStatus: "Konfirmasi penerimaan", submitted: "2026-11-19", target: "2026-12-27", updated: "2026-12-09", brief: "Foto untuk materi promosi terbaru." },
];
export const services = ["All", "Design", "Video", "Photo"];
export const statuses = ["All", "Active", "Need Attention", "Completed", "Cancelled"];
export const categories: Record<string, string> = { "REQ-024": "Campaign", "REQ-023": "Product", "REQ-022": "Product", "REQ-021": "Promotion", "REQ-020": "Campaign", "REQ-019": "Event", "REQ-018": "Promotion" };
