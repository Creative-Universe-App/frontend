"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { initialConversations, getThreadMessages, createDirectDraft, defaultAvatarSrc, messagePeople } from "./messages.data";
import type { Conversation, MessageAttachment, MessagePerson, ThreadMessage } from "./messages.types";

interface MessagesState {
  conversations: Conversation[];
  live?: boolean;
  loading?: boolean;
  loadError?: boolean;
  refreshInbox?: () => void;
  canCompose?: boolean;
  openDirect?: (person: MessagePerson) => Promise<string>;
  markLoaded?: (id: string, messageId: string, signal: AbortSignal) => Promise<void>;
  archivedConversations: Conversation[];
  togglePin: (id: string) => void;
  setArchived: (id: string, archived: boolean) => void | Promise<void>;
  deleteConversation: (id: string) => void;
  createDirectConversation: (person: MessagePerson, text: string, attachments?: MessageAttachment[]) => void;
  createGroupConversation: (name: string, memberIds: string[]) => string | null;
  markRead: (id: string) => void;
  sendMessage: (id: string, text: string, attachments?: MessageAttachment[], replyToId?: string, sendId?: string) => void | Promise<void>;
  editMessage: (id: string, messageId: string, text: string) => void;
}

export const MessagesContext = createContext<MessagesState | null>(null);

function getMessagePreview(text: string, attachments: MessageAttachment[]) {
  if (text) return text;
  if (attachments.length === 1) return attachments[0].file.name;
  return `${attachments.length} attachments`;
}

export function MessagesProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState(initialConversations);
  const togglePin = useCallback((id: string) => {
    setConversations(current => current.map(item =>
      item.id === id && !item.isArchived ? { ...item, isPinned: !item.isPinned } : item
    ));
  }, []);

  const setArchived = useCallback((id: string, archived: boolean) => {
    setConversations(current => current.map(item =>
      item.id === id ? { ...item, isArchived: archived, isPinned: false } : item
    ));
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(current => current.filter(item => item.id !== id));
  }, []);

  const createDirectConversation = useCallback((person: MessagePerson, text: string, attachments: MessageAttachment[] = []) => {
    const value = text.trim();
    if (!value && attachments.length === 0) return;
    const message: ThreadMessage = {
      id: crypto.randomUUID(), sender: "You", text: value, time: "Just now", sentAt: new Date().toISOString(), isOwn: true,
      attachments: [...attachments],
    };
    setConversations(current => {
      const existing = current.find(item => item.id === person.id && !item.isGroup);
      const conversation = existing ?? createDirectDraft(person);
      const updated = {
        ...conversation,
        messages: [...getThreadMessages(conversation), message],
        preview: getMessagePreview(value, attachments),
        time: "Now",
        isRead: true,
      };
      return [updated, ...current.filter(item => item.id !== person.id)];
    });
  }, []);

  const createGroupConversation = useCallback((name: string, memberIds: string[]) => {
    const groupName = name.trim();
    const validMembers = [...new Set(memberIds)].filter(id => messagePeople.some(person => person.id === id));
    if (!groupName || validMembers.length < 2) return null;
    const id = `group-${crypto.randomUUID()}`;
    const conversation: Conversation = {
      id,
      name: groupName,
      avatarSrc: defaultAvatarSrc,
      isGroup: true,
      memberIds: validMembers,
      preview: "Group created",
      body: "",
      time: "Now",
      isRead: true,
      messages: [],
    };
    setConversations(current => [conversation, ...current]);
    return id;
  }, []);

  const markRead = useCallback((id: string) => {
    setConversations(current => {
      if (!current.some(item => item.id === id && !item.isRead)) return current;
      return current.map(item => item.id === id ? { ...item, isRead: true } : item);
    });
  }, []);
  const sendMessage = useCallback((id: string, text: string, attachments: MessageAttachment[] = [], replyToId?: string) => {
    const value = text.trim();
    if (!value && attachments.length === 0) return;
    const message: ThreadMessage = {
      id: crypto.randomUUID(), sender: "You", text: value, time: "Just now", sentAt: new Date().toISOString(), isOwn: true,
      attachments: [...attachments],
    };
    setConversations(current => current.map(item => {
      if (item.id !== id) return item;
      const messages = getThreadMessages(item);
      const reply = replyToId && messages.some(target => target.id === replyToId) ? replyToId : undefined;
      return {
        ...item,
        messages: [...messages, { ...message, replyToId: reply }],
        preview: getMessagePreview(value, attachments),
        time: "Now",
        isRead: true,
      };
    }));
  }, []);

  const editMessage = useCallback((id: string, messageId: string, text: string) => {
    const value = text.trim();
    if (!value) return;
    const editedAt = new Date().toISOString();
    setConversations(current => current.map(item => {
      if (item.id !== id) return item;
      const messages = getThreadMessages(item);
      const target = messages.find(message => message.id === messageId);
      if (!target?.isOwn || !target.text || target.text === value) return item;
      const updated = messages.map(message => message.id === messageId
        ? { ...message, text: value, editedAt }
        : message);
      const latest = updated[updated.length - 1];
      return {
        ...item,
        messages: updated,
        preview: latest.id === messageId ? getMessagePreview(latest.text, latest.attachments ?? []) : item.preview,
      };
    }));
  }, []);

  const value = useMemo(() => ({
    conversations: conversations.filter(item => !item.isArchived),
    archivedConversations: conversations.filter(item => item.isArchived),
    markRead, sendMessage, editMessage, togglePin, setArchived, deleteConversation,
    createDirectConversation, createGroupConversation,
  }), [conversations, markRead, sendMessage, editMessage, togglePin, setArchived,
    deleteConversation, createDirectConversation, createGroupConversation]);

  return (
    <MessagesContext.Provider value={value}>
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const value = useContext(MessagesContext);
  if (!value) throw new Error("MessagesProvider is required");
  return value;
}
