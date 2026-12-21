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
  service: "Design" | "Video" | "Photo";
  kind: "Produksi" | "Review" | "Deadline" | "Delivery";
  schedule: { day: string; time: string };
};

export const upcomingAgenda: readonly UpcomingAgenda[] = [
  { id: "production", name: "Sesi foto katalog baru", service: "Photo", kind: "Produksi", schedule: { day: "24 Des", time: "10.00" } },
  { id: "review", name: "Video profil produk", service: "Video", kind: "Review", schedule: { day: "26 Des", time: "14.00" } },
  { id: "delivery", name: "Foto materi promosi", service: "Photo", kind: "Delivery", schedule: { day: "27 Des", time: "10.00" } },
  { id: "deadline", name: "Desain kampanye akhir tahun", service: "Design", kind: "Deadline", schedule: { day: "29 Des", time: "17.00" } },
];

export const deliveryItems = [
  { id: "DEL-003", name: "Desain media sosial", service: "Design", date: "20 Des 2026", result: "Materi desain untuk kampanye media sosial." },
  { id: "DEL-002", name: "Katalog produk", service: "Photo", date: "18 Des 2026", result: "Foto produk untuk katalog digital." },
  { id: "DEL-001", name: "Video acara internal", service: "Video", date: "10 Des 2026", result: "Video dokumentasi acara internal." },
] as const;

export const activityItems = [
  { id: "activity-1", kind: "status", description: "Status diperbarui: masuk tahap review", request: "Desain katalog", timestamp: "2026-12-21T02:30:00Z" },
  { id: "activity-2", kind: "approval", description: "Brief disetujui", request: "Desain kampanye akhir tahun", timestamp: "2026-12-20T03:15:00Z" },
  { id: "activity-3", kind: "revision", description: "Revisi diperbarui", request: "Banner promosi", timestamp: "2026-12-19T07:00:00Z" },
  { id: "activity-4", kind: "delivery", description: "Hasil diserahkan", request: "Desain media sosial", timestamp: "2026-12-20T08:00:00Z" },
] as const;

// Need Attention counts client actions and can overlap with lifecycle statuses.
export const distribution = {
  service: [
    { label: "Design", value: 10 }, { label: "Video", value: 8 }, { label: "Photo", value: 6 },
  ],
  status: [
    { label: "Active", value: 12 }, { label: "Completed", value: 9 }, { label: "Cancelled", value: 3 },
  ],
} as const;
