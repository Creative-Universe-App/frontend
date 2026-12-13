export type SupportView = "help" | "report" | "tickets";
export type Ticket = { id: string; feature: string; summary: string; description: string; steps: string; attachment: string | null };

export type ReportErrors = { feature: string; summary: string; description: string; attachment: string };
