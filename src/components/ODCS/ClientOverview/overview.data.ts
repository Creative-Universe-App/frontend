export const summaryMetrics = [
  { id: "total", label: "Total Requests", value: 24 },
  { id: "active", label: "Active Requests", value: 12 },
  { id: "attention", label: "Need Attention", value: 3 },
  { id: "completed", label: "Completed Requests", value: 9 },
] as const;

export const attentionItems = [
  { id: "REQ-024", name: "Desain kampanye akhir tahun", service: "Design", action: "Perbaiki brief" },
  { id: "REQ-023", name: "Video profil produk", service: "Video", action: "Tinjau hasil" },
  { id: "REQ-018", name: "Foto materi promosi", service: "Photo", action: "Konfirmasi penerimaan" },
] as const;

// Illustrative service-specific stages, not a measurement of real progress.
export const activeRequests = [
  { id: "REQ-024", name: "Desain kampanye akhir tahun", service: "Design", assignee: "Rina Putri", status: "Active", stage: "Koreksi brief", target: "29 Des 2026" },
  { id: "REQ-023", name: "Video profil produk", service: "Video", assignee: "Dimas Pratama", status: "Active", stage: "Review hasil video", target: "30 Des 2026" },
  { id: "REQ-018", name: "Foto materi promosi", service: "Photo", assignee: "Nadia Sari", status: "Active", stage: "Konfirmasi hasil foto", target: "27 Des 2026" },
] as const;

type UpcomingAgenda = {
  id: string;
  name: string;
  requestId: string;
  schedule: { day: string; time: string };
  involvement: "Tinjauan diperlukan" | "Kehadiran diperlukan" | "Untuk diketahui";
} & (
  | { service: "Design"; kind: "Brief Review" | "Result Review" | "Scheduled Delivery" }
  | { service: "Video"; kind: "Brief Review" | "Script Review" | "Storyboard Review" | "Shooting Schedule" | "Result Review" | "Scheduled Delivery" | "Publication Schedule" }
  | { service: "Photo"; kind: "Brief Review" | "Moodboard Review" | "Shooting Schedule" | "Result Review" | "Scheduled Delivery" }
);

export const upcomingAgenda: readonly UpcomingAgenda[] = [
  { id: "brief-review", requestId: "REQ-024", name: "Desain kampanye akhir tahun", service: "Design", kind: "Brief Review", involvement: "Tinjauan diperlukan", schedule: { day: "24 Des", time: "10.00" } },
  { id: "script-review", requestId: "REQ-023", name: "Video profil produk", service: "Video", kind: "Script Review", involvement: "Tinjauan diperlukan", schedule: { day: "26 Des", time: "14.00" } },
  { id: "shooting", requestId: "REQ-018", name: "Foto materi promosi", service: "Photo", kind: "Shooting Schedule", involvement: "Kehadiran diperlukan", schedule: { day: "27 Des", time: "10.00" } },
  { id: "delivery", requestId: "REQ-024", name: "Desain kampanye akhir tahun", service: "Design", kind: "Scheduled Delivery", involvement: "Untuk diketahui", schedule: { day: "29 Des", time: "17.00" } },
];
export const deliveryItems = [
  { id: "DEL-003", name: "Desain media sosial", service: "Design", date: "20 Des 2026", result: "Materi desain untuk kampanye media sosial." },
  { id: "DEL-002", name: "Katalog produk", service: "Photo", date: "18 Des 2026", result: "Foto produk untuk katalog digital." },
  { id: "DEL-001", name: "Video acara internal", service: "Video", date: "10 Des 2026", result: "Video dokumentasi acara internal." },
] as const;

export const distribution = [
  { label: "Design", value: 10 }, { label: "Video", value: 8 }, { label: "Photo", value: 6 },
] as const;
