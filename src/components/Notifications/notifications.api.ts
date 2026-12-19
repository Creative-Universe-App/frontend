import { portalCsrfToken } from "@/lib/portalSession";
import type { Notification } from "./notifications.types";

const endpoint = "/api/portal/notifications";
const messages: Record<string, string> = {
  creative_application_submitted: "A creative application is ready for review.",
  creative_application_approved: "Your creative application was approved.",
  login_ticket_assigned: "A login support ticket was assigned to you.",
  direct_message: "You received a new message.",
  design_message: "You received a new design message.",
  design_brief_ready: "A design brief is ready for review.",
  design_brief_returned: "A design brief was returned.",
  design_brief_accepted: "A design brief was accepted.",
  design_output_ready: "Design output is ready for review.",
  design_output_decided: "A decision was made on design output.",
  design_cancelled: "A design request was cancelled.",
  design_cancellation_rejected: "A design cancellation was rejected.",
  design_assignment_review_required: "A design assignment needs review.",
  production_assignment_review_required: "A production assignment needs review.",
  retail_kv_updated: "A retail task was updated.",
  support_updated: "A support ticket was updated.",
};

interface NotificationResponse {
  unread_count: number;
  notifications: {
    current_page: number;
    last_page: number;
    data: { id: number; type: string; created_at: string; read_at: string | null }[];
  };
}

const dateTime = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

export async function loadNotifications(page: number, signal?: AbortSignal) {
  const response = await fetch(`${endpoint}?page=${page}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error("Notifications could not be loaded.");
  const { unread_count, notifications }: NotificationResponse = await response.json();
  const today = new Date().toDateString();
  return {
    page: notifications.current_page,
    hasMore: notifications.current_page < notifications.last_page,
    unreadCount: unread_count,
    items: notifications.data.map((entry): Notification => {
      const timestamp = entry.created_at.includes(" ") ? entry.created_at.replace(" ", "T") + "Z" : entry.created_at;
      const date = new Date(timestamp);
      return {
        id: String(entry.id),
        name: "Creative Universe",
        message: messages[entry.type] ?? "You have a new notification.",
        time: Number.isNaN(date.getTime()) ? "" : dateTime.format(date),
        group: date.toDateString() === today ? "Today" : "Earlier",
        image: "/brand/logo.svg",
        imageType: "thumbnail",
        isRead: entry.read_at !== null,
      };
    }),
  };
}

export async function updateNotification(id: string, action: "read" | "dismiss", read: boolean, signal: AbortSignal) {
  const token = await portalCsrfToken();
  const response = await fetch(`${endpoint}/${id}/${action}`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json", "X-XSRF-TOKEN": token },
    body: action === "read" ? JSON.stringify({ read }) : undefined,
    signal,
  });
  if (!response.ok) throw new Error("Notification could not be updated.");
}
