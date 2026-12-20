export interface MessageAttachment {
  id: string;
  file: File | { name: string; size: number; type: ""; downloadUrl: string };
}

export interface ThreadMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  sentAt: string;
  isOwn: boolean;
  attachments?: MessageAttachment[];
  replyToId?: string;
  editedAt?: string;
}

export type MessageComposition =
  | { kind: "reply"; message: ThreadMessage }
  | { kind: "edit"; message: ThreadMessage; text: string };

export interface Conversation {
  id: string;
  name: string;
  avatarSrc: string;
  preview: string;
  body: string;
  time: string;
  isRead: boolean;
  isGroup?: boolean;
  contactId?: string;
  live?: boolean;
  memberIds?: string[];
  isPinned?: boolean;
  isArchived?: boolean;
  messages?: ThreadMessage[];
}

export type ConversationAction = "pin" | "archive" | "delete";

export interface MessagePerson {
  id: string;
  name: string;
  role: string;
  avatarSrc: string;
}

export type ComposeMode = "message" | "group";
