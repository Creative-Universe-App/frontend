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

export const upcomingItems = [
  { id: "deliveries", title: "Upcoming Deliveries", description: "Materi promosi", schedule: { day: "24 Des", time: "10.00" } },
  { id: "reviews", title: "Upcoming Reviews", description: "Desain katalog", schedule: { day: "26 Des", time: "14.00" } },
  { id: "deadlines", title: "Approaching Deadlines", description: "Brief desain kampanye", schedule: { day: "29 Des", time: "17.00" } },
];

export const deliveryItems = [
  { title: "Desain media sosial", description: "Materi kampanye akhir tahun · 20 Des" },
  { title: "Katalog produk", description: "Desain katalog digital · 18 Des" },
  { title: "Banner promosi", description: "Materi promosi toko · 15 Des" },
];

export const activityItems = [
  { title: "Status Updates", description: "Desain katalog masuk tahap review · 21 Des" },
  { title: "Brief Approvals", description: "Brief desain kampanye disetujui · 20 Des" },
  { title: "Revisions", description: "Revisi banner promosi diperbarui · 19 Des" },
  { title: "Deliveries", description: "Desain media sosial diserahkan · 20 Des" },
];

export const draftItems = [
  { title: "Desain materi peluncuran", description: "Draft Design · Diperbarui 21 Des" },
  { title: "Konten media sosial", description: "Draft Design · Diperbarui 19 Des" },
  { title: "Banner promosi toko", description: "Draft Design · Diperbarui 17 Des" },
];

// Need Attention counts client actions and can overlap with lifecycle statuses.
export const distribution = { total: 24, active: 12, completed: 9, cancelled: 3 } as const;
