import { useState } from "react";
import { categories, requests } from "./requests.data";
import type { ClientRequest, RequestFilters, RequestView } from "./requests.types";

const defaultFilters: RequestFilters = {
  status: "All", assignee: "All", category: "All", from: "", until: "", query: "", sort: "newest",
};

function compareRequests(a: ClientRequest, b: ClientRequest, sort: string) {
  switch (sort) {
    case "oldest": return a.submitted.localeCompare(b.submitted);
    case "target": return a.target.localeCompare(b.target);
    case "updated": return b.updated.localeCompare(a.updated);
    default: return b.submitted.localeCompare(a.submitted);
  }
}

export function useMyRequests(initialRequestId?: string) {
  const [service, setService] = useState("All");
  const [filters, setFilters] = useState(defaultFilters);
  const [view, setView] = useState<RequestView>("table");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("5");
  const [preview, setPreview] = useState<ClientRequest>();
  const [cancelCandidate, setCancelCandidate] = useState<ClientRequest>();
  const [cancelled, setCancelled] = useState<string[]>([]);
  const [selected, setSelected] = useState(() => requests.find(row => row.id === initialRequestId));

  const { status, assignee, category, from, until, query, sort } = filters;
  const search = query.trim().toLowerCase();
  const filtered = requests
    .map(row => cancelled.includes(row.id) ? { ...row, status: "Cancelled" as const, workflowStatus: "Batal", needsAttention: false } : row)
    .filter(row =>
      (service === "All" || row.type === service) &&
      (status === "All" || (status === "Need Attention" ? row.needsAttention : row.status === status)) &&
      (assignee === "All" || row.assignee === assignee) &&
      (category === "All" || categories[row.id] === category) &&
      (!from || row.submitted >= from) &&
      (!until || row.submitted <= until) &&
      (row.id + " " + row.name).toLowerCase().includes(search)
    )
    .sort((a, b) => compareRequests(a, b, sort));

  const totalPages = Math.max(1, Math.ceil(filtered.length / Number(pageSize)));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * Number(pageSize), currentPage * Number(pageSize));

  function changeService(next: string) {
    setService(next);
    setPage(1);
  }

  function changeFilter(field: keyof RequestFilters, value: string) {
    setFilters(current => ({ ...current, [field]: value }));
    setPage(1);
  }

  function resetFilters() {
    setFilters(current => ({ ...defaultFilters, sort: current.sort }));
    setPage(1);
  }

  function changePageSize(size: string) {
    setPageSize(size);
    setPage(1);
  }

  function confirmCancellation() {
    if (!cancelCandidate) return;
    setCancelled(current => [...current, cancelCandidate.id]);
    setPreview(undefined);
    setCancelCandidate(undefined);
  }

  function closeDetail() {
    setSelected(undefined);
    if (initialRequestId) window.location.hash = "#odcs-my-requests";
  }

  return {
    service, changeService, filters, changeFilter, resetFilters, view, setView,
    preview, setPreview, cancelCandidate, setCancelCandidate, confirmCancellation,
    selected, setSelected, closeDetail, rows, filtered, hasRequests: requests.some(row => service === "All" || row.type === service),
    pagination: { count: filtered.length, currentPage, totalPages, pageSize, onPageChange: setPage, onPageSizeChange: changePageSize },
  };
}
