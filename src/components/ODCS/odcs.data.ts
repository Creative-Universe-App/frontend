export type RequestType = "design" | "video";
export type Role = "client" | RequestType;
export type RequestStatus = "draft" | "pending" | "returned" | "queued";
export type DraftStep = 0 | 1 | 2;

export type Brief = {
  type: RequestType | "";
  title: string;
  category: string;
  assignee: string;
  brief: string;
  references: string;
  mode: "auto" | "manual";
  target: string;
};

export type OdcsRequest = {
  id: string;
  status: RequestStatus;
  step: DraftStep;
  brief: Brief;
  updated: string;
  versions: Brief[];
  events: { label: string; actor: string; date: string }[];
  returnReason?: string;
  clientApproved?: boolean;
};

export const earliestDate = "2027-01-08";
export const clientName = "Dina Putri";
export const requestTypes = {
  design: {
    label: "Design",
    creativeLabel: "Creative Designer",
    assignees: ["Ari Pratama", "Naya Candra"],
    categories: [
      { id: "social", label: "Media sosial" },
      { id: "print", label: "Materi cetak" },
      { id: "identity", label: "Identitas visual" },
    ],
  },
  video: {
    label: "Video",
    creativeLabel: "Creative Video",
    assignees: ["Raka Wijaya", "Sinta Lestari"],
    categories: [
      { id: "short", label: "Video pendek" },
      { id: "profile", label: "Video profil" },
      { id: "event", label: "Dokumentasi acara" },
    ],
  },
};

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

export function categoryLabel(brief: Brief) {
  return (brief.type && requestTypes[brief.type].categories.find(category => category.id === brief.category)?.label)
    || "Belum dipilih";
}

export function requestStatus(request: OdcsRequest) {
  const status = statusLabels[request.status];
  if (request.brief.type === "video" && request.status === "pending") {
    return { ...status, label: request.clientApproved ? "Menunggu ACC Manager" : "Menunggu ACC brief" };
  }
  if (request.brief.type === "video" && request.status === "queued") {
    return { ...status, label: "Siap pra-produksi" };
  }
  return status;
}

export function targetLabel(brief: Brief) {
  return dateLabel(brief.mode === "manual" ? brief.target : earliestDate);
}

export function emptyRequest(id: string, updated: string): OdcsRequest {
  return {
    id, updated, status: "draft", step: 0, versions: [], events: [],
    brief: { type: "", title: "", category: "", assignee: "", brief: "", references: "", mode: "auto", target: "" },
  };
}

function sample(
  id: string, status: RequestStatus, title: string, category: string, brief: string, returnReason?: string, type: RequestType = "design",
): OdcsRequest {
  const request = emptyRequest(id, "2027-01-04");
  const assignee = requestTypes[type].assignees[0];
  const fields = { ...request.brief, type, title, category, assignee, brief };
  const events = status === "draft" ? [] : [{ label: "Brief versi 1 dikirim", actor: clientName, date: request.updated }];
  if (returnReason) events.push({ label: "Brief dikembalikan", actor: assignee, date: request.updated });
  const videoApproved = type === "video" && status === "queued";
  if (videoApproved) {
    events.push(
      { label: "ACC Client untuk brief versi 1", actor: clientName, date: request.updated },
      { label: "ACC Manager untuk brief versi 1", actor: "Manager", date: request.updated },
    );
  } else if (status === "queued") {
    events.push({ label: "Brief versi 1 diterima", actor: assignee, date: request.updated });
  }
  return {
    ...request, status, step: 1, brief: fields, returnReason, events, clientApproved: videoApproved,
    versions: status === "draft" ? [] : [fields],
  };
}

export const sampleRequests = [
  sample("ODCS-106", "pending", "Video teaser peluncuran", "short",
    "Buat teaser 20 detik untuk Reels. Gunakan format vertikal dan akhiri dengan tanggal peluncuran.", undefined, "video"),
  sample("DSG-104", "pending", "Materi kampanye awal tahun", "social",
    "Buat tiga aset untuk kampanye awal tahun. Siapkan satu visual utama dan dua adaptasi untuk feed serta stories. Gunakan pesan yang mudah dibaca dan sisakan ruang untuk tanggal promo."),
  sample("DSG-103", "returned", "Poster program loyalitas", "print",
    "Rancang poster program loyalitas untuk area kasir. Siapkan versi A3 dengan ruang untuk QR code.",
    "Mohon tambahkan tanggal program dan pesan utama yang akan dicetak."),
  sample("ODCS-105", "queued", "Video profil studio", "profile",
    "Produksi video profil 90 detik dengan wawancara tim dan cuplikan ruang kerja.", undefined, "video"),
  sample("DSG-102", "queued", "Pembaruan identitas acara internal", "identity",
    "Siapkan identitas visual acara internal, termasuk variasi judul dan warna untuk presentasi."),
  sample("DSG-101", "draft", "Konten peluncuran Januari", "social", ""),
];

export function referenceLinks(value: string) {
  return value.split("\n").map(line => line.trim()).filter(Boolean);
}
