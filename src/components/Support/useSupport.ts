import { useId, useState, type FormEvent } from "react";
import { features } from "./support.config";
import type { ReportErrors, SupportView, Ticket } from "./support.types";

export function useSupport() {
  const [view, setView] = useState<SupportView>("help");
  const [query, setQuery] = useState("");
  const [feature, setFeature] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState<ReportErrors>({ feature: "", summary: "", description: "", attachment: "" });
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const fileId = useId();
  const selected = tickets.find(ticket => ticket.id === selectedId);
  function navigate(next: SupportView) { setView(next); setSelectedId(null); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = { feature: features.includes(feature) ? "" : "Pilih fitur terkait.", summary: summary.trim() ? "" : "Isi ringkasan kendala.", description: description.trim() ? "" : "Jelaskan kendala yang Anda alami.", attachment: attachment && attachment.size > 20 * 1024 * 1024 ? "Ukuran lampiran maksimal 20 MiB." : "" };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    const ticket: Ticket = { id: `DEMO-${String(tickets.length + 1).padStart(3, "0")}`, feature, summary: summary.trim(), description: description.trim(), steps: steps.trim(), attachment: attachment?.name ?? null };
    setTickets(current => [ticket, ...current]);
    setFeature(""); setSummary(""); setDescription(""); setSteps(""); setAttachment(null);
    setSelectedId(ticket.id); setView("tickets");
  }

  return {
    view,
    navigate,
    guides: { query, onQueryChange: setQuery, onReport: () => navigate("report") },
    report: {
      feature, summary, description, steps, errors, fileId,
      onFeatureChange: (value: string) => { setFeature(value); setErrors({ ...errors, feature: "" }); },
      onSummaryChange: (value: string) => { setSummary(value); setErrors({ ...errors, summary: "" }); },
      onDescriptionChange: (value: string) => { setDescription(value); setErrors({ ...errors, description: "" }); },
      onStepsChange: setSteps,
      onAttachmentChange: (value: File | null) => { setAttachment(value); setErrors({ ...errors, attachment: "" }); },
      onSubmit: submit,
    },
    tickets: { tickets, selected, onSelect: setSelectedId, onReport: () => navigate("report") },
  };
}
