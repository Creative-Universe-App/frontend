export type ClientDraft = { id: string; name: string; type: string; category: string; brief: string; created: string; updated: string };
export const clientDraftExamples: ClientDraft[] = [
  { id: "DR-006", name: "Desain materi peluncuran", type: "Design", category: "Campaign", brief: "Materi untuk peluncuran produk baru.", created: "2026-12-18", updated: "2026-12-21" },
  { id: "DR-005", name: "Video profil produk", type: "Video", category: "Product", brief: "Video pengenalan produk.", created: "2026-12-16", updated: "2026-12-20" },
  { id: "DR-004", name: "Foto katalog", type: "Photo", category: "Product", brief: "", created: "2026-12-13", updated: "2026-12-19" },
  { id: "DR-003", name: "Konten media sosial", type: "Design", category: "Campaign", brief: "Konten untuk kanal sosial.", created: "2026-12-10", updated: "2026-12-18" },
  { id: "DR-002", name: "Dokumentasi acara", type: "Video", category: "Event", brief: "", created: "2026-12-08", updated: "2026-12-17" },
  { id: "DR-001", name: "Foto promosi", type: "Photo", category: "Promotion", brief: "Foto untuk materi promosi.", created: "2026-12-05", updated: "2026-12-16" },
];

export const draftCompleteness = (draft: ClientDraft) => Math.round([draft.name, draft.type, draft.category, draft.brief].filter(value => value.trim()).length / 4 * 100);
export const draftDate = (value: string) => new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
