"use client";

import { useRef, useState } from "react";
import ConversationHeader from "./Thread/ConversationHeader";
import MessageThread from "./Thread/MessageThread";
import MessageComposer from "./Thread/MessageComposer";
import MessageAttachmentCard from "./Thread/MessageAttachmentCard";
import { MentionText, MessageQuote } from "./Thread/MessageComposition";
import { getThreadMessages, initialConversations, messagePeople } from "./messages.data";
import type { ConversationAction, MessageAttachment } from "./messages.types";

const exampleConversation = initialConversations[0];
const exampleMessage = getThreadMessages(exampleConversation)[0];

export function MessageThreadPreview() {
  const [conversation, setConversation] = useState(exampleConversation);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState("");
  return (
    <div className="flex h-96 min-w-0 flex-col">
      <MessageThread conversation={conversation} headingRef={headingRef} isDraft={false}
        onBack={() => setStatus("Back dipilih dalam preview.")}
        onSend={(text, attachments = [], replyToId) => setConversation(current => ({ ...current, messages: [...getThreadMessages(current), { id: crypto.randomUUID(), sender: "You", text, time: "Just now", sentAt: new Date().toISOString(), isOwn: true, attachments, replyToId }] }))}
        onEdit={(id, text) => setConversation(current => ({ ...current, messages: getThreadMessages(current).map(message => message.id === id ? { ...message, text, editedAt: new Date().toISOString() } : message) }))}
        onAction={action => setStatus(`${action} dipilih dalam preview.`)} />
      <span role="status" className="sr-only">{status}</span>
    </div>
  );
}

export function ConversationHeaderPreview() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState("");
  function onAction(action: ConversationAction) { setStatus(`${action} dipilih dalam preview.`); }
  return <><ConversationHeader conversation={exampleConversation} headingRef={headingRef} onBack={() => setStatus("Back dipilih dalam preview.")} onAction={onAction} isDraft={false} /><span role="status" className="sr-only">{status}</span></>;
}

export function MessageComposerPreview() {
  const [sent, setSent] = useState("");
  return <><MessageComposer name={exampleConversation.name} composition={null} mentionPeople={messagePeople} onSend={text => setSent(text)} onCancelComposition={() => {}} onEditText={() => {}} onSaveEdit={() => {}} />{sent && <p role="status">{sent}</p>}</>;
}

export function MessageAttachmentCardPreview() {
  const [attachment, setAttachment] = useState<MessageAttachment | null>(() => ({ id: "sample", file: new File(["Contoh lampiran"], "contoh.txt", { type: "text/plain" }) }));
  return attachment ? <MessageAttachmentCard attachment={attachment} onRemove={() => setAttachment(null)} /> : <span>Attachment dihapus.</span>;
}

export function MessageQuotePreview() { return <MessageQuote message={exampleMessage} />; }
export function MentionTextPreview() { return <p><MentionText text={`Halo @${messagePeople[0].name}, silakan cek pesan ini.`} people={messagePeople} /></p>; }
