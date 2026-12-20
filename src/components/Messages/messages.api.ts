import { portalCsrfToken } from "@/lib/portalSession";
import { defaultAvatarSrc } from "./messages.data";
import type { Conversation, MessageAttachment, MessagePerson, ThreadMessage } from "./messages.types";

const base = "/api/portal/messages";
const inboxTime = new Intl.DateTimeFormat("en", { dateStyle: "short", timeStyle: "short" });
type Page<T> = { data: T[]; current_page: number; last_page: number };
type InboxRow = {
  id: number; contact_id: number; contact_name: string;
  last_activity_at: string; archived_at: string | null; unread_count: number;
};
type MessageRow = {
  id: number; sender_id: number; body: string | null; created_at: string;
  attachment: { filename: string; byte_size: number } | null;
};

export class MessagesRequestError extends Error {
  constructor(readonly status: number, message: string) { super(message); }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers({ Accept: "application/json" });
  if (init.method && init.method !== "GET") {
    headers.set("X-XSRF-TOKEN", await portalCsrfToken());
    if (typeof init.body === "string") headers.set("Content-Type", "application/json");
  }
  const response = await fetch(base + path, { ...init, headers, cache: "no-store" });
  if (!response.ok) {
    const details = response.status === 422 ? await response.json().catch(() => null) : null;
    throw new MessagesRequestError(response.status,
      details?.message ?? (response.status === 403 ? "You do not have permission for this action." : `Messages request failed (HTTP ${response.status}).`));
  }
  return response.status === 204 ? undefined as T : response.json();
}

function serverDate(value: string) {
  return new Date(value.includes(" ") ? value.replace(" ", "T") + "Z" : value);
}

async function pages<T>(path: string, signal?: AbortSignal) {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const result = await request<Page<T>>(`${path}${path.includes("?") ? "&" : "?"}page=${page}`, { signal });
    items.push(...result.data);
    if (page >= result.last_page) return items;
  }
}

export async function loadInbox(archived: boolean, signal?: AbortSignal): Promise<Conversation[]> {
  const rows = await pages<InboxRow>(`/conversations?archived=${archived ? 1 : 0}`, signal);
  return rows.map(row => ({
    id: String(row.id),
    contactId: String(row.contact_id),
    name: row.contact_name,
    avatarSrc: defaultAvatarSrc,
    time: inboxTime.format(serverDate(row.last_activity_at)),
    preview: "",
    body: "",
    isRead: row.unread_count === 0,
    isArchived: Boolean(row.archived_at),
    live: true,
  }));
}

export async function loadContacts(query: string, signal: AbortSignal): Promise<MessagePerson[]> {
  const search = query.trim();
  const rows = await pages<{ id: number; name: string }>(search ? `/contacts?q=${encodeURIComponent(search)}` : "/contacts", signal);
  return rows.map(row => ({ id: String(row.id), name: row.name, role: "", avatarSrc: defaultAvatarSrc }));
}

export async function loadThread(id: string, contactName: string, actorId: number, page: number, signal?: AbortSignal) {
  const path = `/conversations/${id}/messages`;
  const result = await request<Page<MessageRow>>(`${path}?page=${page}`, { signal });
  const items = result.data.map((row): ThreadMessage => ({
    id: String(row.id),
    sender: row.sender_id === actorId ? "You" : contactName,
    text: row.body ?? "",
    time: "",
    sentAt: serverDate(row.created_at).toISOString(),
    isOwn: row.sender_id === actorId,
    attachments: row.attachment ? [{
      id: String(row.id),
      file: { name: row.attachment.filename, size: row.attachment.byte_size, type: "", downloadUrl: `${base}${path}/${row.id}/attachment` },
    }] : [],
  })).reverse();
  return { items, hasMore: result.current_page < result.last_page };
}

export async function createConversation(recipient: string) {
  const result = await request<{ id: number }>("/conversations", {
    method: "POST", body: JSON.stringify({ recipient_id: Number(recipient) }),
  });
  return String(result.id);
}

export async function postMessage(id: string, text: string, attachments: MessageAttachment[], sendId: string) {
  const file = attachments[0]?.file;
  if (attachments.length > 1 || (file && (!(file instanceof File) || file.size > 20 * 1024 * 1024))) {
    throw new Error("Choose one attachment up to 20 MB.");
  }
  const body = new FormData();
  body.set("client_send_id", sendId);
  if (text) body.set("body", text);
  if (file) body.set("attachment", file);
  await request(`/conversations/${id}/messages`, { method: "POST", body });
}

export function markThreadRead(id: string, messageId: string, signal?: AbortSignal) {
  return request(`/conversations/${id}/read`, { method: "POST", body: JSON.stringify({ message_id: Number(messageId) }), signal });
}

export function archiveConversation(id: string, archived: boolean) {
  return request(`/conversations/${id}/preferences`, { method: "PATCH", body: JSON.stringify({ archived }) });
}
