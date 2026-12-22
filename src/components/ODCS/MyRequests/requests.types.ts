export type RequestView = "table" | "list" | "board" | "calendar";

export interface ClientRequest {
  id: string;
  name: string;
  type: string;
  assignee: string;
  status: "Active" | "Completed" | "Cancelled";
  workflowStatus: string;
  needsAttention?: boolean;
  submitted: string;
  target: string;
  updated: string;
  brief: string;
}

export interface RequestFilters {
  status: string;
  assignee: string;
  category: string;
  from: string;
  until: string;
  query: string;
  sort: string;
}
