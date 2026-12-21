export type DesignRole = "orderer" | "designer";
export type DesignStatus = "draft" | "pending" | "returned" | "queued";
export type DraftStep = 0 | 1 | 2;

export type DesignBrief = {
  title: string;
  category: string;
  designer: string;
  brief: string;
  references: string;
  mode: "auto" | "manual";
  target: string;
};

export type DesignRequest = {
  id: string;
  status: DesignStatus;
  step: DraftStep;
  brief: DesignBrief;
  updated: string;
  versions: DesignBrief[];
  events: { label: string; actor: string; date: string }[];
  returnReason?: string;
};

export const earliestDate = "2027-01-08";
export const ordererName = "Dina Putri";
export const designers = ["Ari Pratama", "Naya Candra"];
export const categories = [
  { id: "social", label: "Media sosial" },
  { id: "print", label: "Materi cetak" },
  { id: "identity", label: "Identitas visual" },
];

export const statusLabels = {
  draft: { label: "Draft", color: "neutral" },
  pending: { label: "Menunggu pemeriksaan", color: "informative" },
  returned: { label: "Perlu diperbaiki", color: "notice" },
  queued: { label: "Masuk antrean", color: "positive" },
} as const;

export function dateLabel(value: string) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function categoryLabel(value: string) {
  return categories.find(category => category.id === value)?.label ?? "Belum dipilih";
}

export function targetLabel(brief: DesignBrief) {
  return dateLabel(brief.mode === "manual" ? brief.target : earliestDate);
}

export function emptyRequest(id: string, updated: string): DesignRequest {
  return {
    id, updated, status: "draft", step: 0, versions: [], events: [],
    brief: { title: "", category: "", designer: "", brief: "", references: "", mode: "auto", target: "" },
  };
}

function sample(
  id: string, status: DesignStatus, title: string, category: string, brief: string, returnReason?: string,
): DesignRequest {
  const request = emptyRequest(id, "2027-01-04");
  const fields = { ...request.brief, title, category, designer: designers[0], brief };
  const events = status === "draft" ? [] : [{ label: "Brief versi 1 dikirim", actor: ordererName, date: request.updated }];
  if (returnReason) events.push({ label: "Brief dikembalikan", actor: designers[0], date: request.updated });
  if (status === "queued") events.push({ label: "Brief versi 1 diterima", actor: designers[0], date: request.updated });
  return {
    ...request, status, step: 1, brief: fields, returnReason, events,
    versions: status === "draft" ? [] : [fields],
  };
}

export const sampleRequests = [
  sample("DSG-104", "pending", "Materi kampanye awal tahun", "social",
    "Buat tiga aset untuk kampanye awal tahun. Siapkan satu visual utama dan dua adaptasi untuk feed serta stories. Gunakan pesan yang mudah dibaca dan sisakan ruang untuk tanggal promo."),
  sample("DSG-103", "returned", "Poster program loyalitas", "print",
    "Rancang poster program loyalitas untuk area kasir. Siapkan versi A3 dengan ruang untuk QR code.",
    "Mohon tambahkan tanggal program dan pesan utama yang akan dicetak."),
  sample("DSG-102", "queued", "Pembaruan identitas acara internal", "identity",
    "Siapkan identitas visual acara internal, termasuk variasi judul dan warna untuk presentasi."),
  sample("DSG-101", "draft", "Konten peluncuran Januari", "social", ""),
];

export function referenceLinks(value: string) {
  return value.split("\n").map(line => line.trim()).filter(Boolean);
}
