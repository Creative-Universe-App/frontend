import { useEffect, useState } from "react";
import { designApi, type DesignPage, type DesignRow } from "./odcs.api";

const attentionLabels = {
  returned: "Brief dikembalikan",
  orderer_review: "Tahap review Pengorder",
} as const;

type AttentionStatus = keyof typeof attentionLabels;

export type AttentionRequest = {
  id: number;
  title: string;
  label: (typeof attentionLabels)[AttentionStatus];
};

export type OverviewResource<T> =
  | { state: "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; data: T };

export async function loadLatestDraft(signal: AbortSignal): Promise<DesignRow | null> {
  // The owner-scoped endpoint sorts unsubmitted drafts by updated_at, then id, descending.
  const drafts = await designApi<DesignPage>("drafts?page=1", { signal });
  return drafts.data[0] ?? null;
}

export async function loadAttentionRequests(signal: AbortSignal): Promise<AttentionRequest[]> {
  // For member/admin, Portal scopes this endpoint to the request owner. `handoff` alone
  // does not say whether Client or Designer must confirm receipt, so it is not included.
  const statuses = Object.keys(attentionLabels) as AttentionStatus[];
  const results = await Promise.all(statuses.map(async status => {
    const page = await designApi<DesignPage>(`requests?status=${status}&page=1`, { signal });
    return page.data.filter(row => row.status === status).map(row => ({
      id: row.id,
      title: row.title || "Tanpa judul",
      label: attentionLabels[status],
    }));
  }));
  // Each filtered page is sorted by descending ID and contains up to 25 rows.
  const rows = new Map(results.flat().map(row => [row.id, row]));
  return Array.from(rows.values()).sort((a, b) => b.id - a.id).slice(0, 6);
}

export function useOverviewResource<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [attempt, setAttempt] = useState(0);
  const [resource, setResource] = useState<OverviewResource<T>>({ state: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal).then(data => {
      if (!controller.signal.aborted) setResource({ state: "ready", data });
    }).catch(reason => {
      if (controller.signal.aborted) return;
      const message = reason instanceof Error && !(reason instanceof SyntaxError || reason instanceof TypeError)
        ? reason.message : "Data Design tidak bisa dimuat. Periksa koneksi atau coba lagi.";
      setResource({ state: "error", message });
    });
    return () => controller.abort();
  }, [load, attempt]);

  return { resource, retry: () => {
    setResource({ state: "loading" });
    setAttempt(value => value + 1);
  } };
}
