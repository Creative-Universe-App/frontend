import { portalCsrfToken } from "@/lib/portalSession";

export type DesignRow = {
  id: number;
  title: string | null;
  status?: string;
  target_date?: string | null;
};

export type DesignEntry = DesignRow & {
  brief: string | null;
  revision?: number;
};

export type DesignPage = {
  data: DesignRow[];
  current_page: number;
  last_page: number;
};

export async function designApi<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (options.body) {
    headers.set("Content-Type", "application/json");
    headers.set("X-XSRF-TOKEN", await portalCsrfToken());
  }
  const response = await fetch(`/api/portal/odcs/design/${path}`, {
    ...options, headers, cache: "no-store",
  });
  if (!response.ok) {
    const message = {
      401: "Sesi berakhir. Masuk kembali untuk membuka ODCS.",
      403: "Akun ini tidak memiliki akses.",
      404: "Data atau endpoint Design belum tersedia.",
      409: "Draft berubah atau sudah disimpan. Muat ulang daftar sebelum mencoba lagi.",
      419: "Sesi formulir berakhir. Coba lagi.",
      422: "Periksa judul dan brief sebelum menyimpan.",
    }[response.status] ?? "Permintaan ODCS gagal. Coba lagi.";
    throw new Error(message);
  }
  return response.json() as Promise<T>;
}
