import { useEffect, useMemo, useRef, useState, type Ref } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageBubble from "./MessageBubble";
import MessageComposer from "./MessageComposer";
import MessageAttachmentCard from "./MessageAttachmentCard";
import MessageImage from "./MessageImage";
import ConversationHeader from "./ConversationHeader";
import type { Conversation, ConversationAction, MessageAttachment, MessageComposition, ThreadMessage } from "../messages.types";
import { getThreadMessages, messagePeople } from "../messages.data";
import { MessageQuote, MentionText } from "./MessageComposition";

interface MessageThreadProps {
  conversation: Conversation;
  onBack: () => void;
  headingRef: Ref<HTMLHeadingElement>;
  onSend: (text: string, attachments?: MessageAttachment[], replyToId?: string, sendId?: string) => void | Promise<void>;
  onEdit: (messageId: string, text: string) => void;
  onAction: (action: ConversationAction, item: Conversation) => void;
  isDraft: boolean;
  loading?: boolean;
  failed?: boolean;
  onRetry?: () => void;
  onLoadEarlier?: () => void;
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});
const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Jakarta",
});

function groupMessagesByDate(messages: ThreadMessage[]) {
  const groups: { date: string; messages: ThreadMessage[] }[] = [];
  for (const message of messages) {
    const date = dateFormatter.format(new Date(message.sentAt));
    const previous = groups[groups.length - 1];
    if (previous?.date === date) previous.messages.push(message);
    else groups.push({ date, messages: [message] });
  }
  return groups;
}

const timelineFocus = style({ outlineColor: "focus-ring", outlineStyle: { default: "none", ":focus-visible": "solid" }, outlineWidth: 2, outlineOffset: -2 });
const emptyText = style({ font: "body-sm", color: "neutral-subdued" });
const detailText = style({ font: "detail-sm", color: "neutral-subdued" });

export default function MessageThread({ conversation, onBack, onSend, headingRef, onAction, isDraft, onEdit, loading, failed, onRetry, onLoadEarlier }: MessageThreadProps) {
  const messages = useMemo(() => getThreadMessages(conversation), [conversation]);
  const dateGroups = useMemo(() => groupMessagesByDate(messages), [messages]);
  const messagesById = useMemo(() => new Map(messages.map(message => [message.id, message])), [messages]);
  const [composition, setComposition] = useState<MessageComposition | null>(null);
  const mentionPeople = conversation.isGroup ? messagePeople.filter(person => conversation.memberIds
    ? conversation.memberIds.includes(person.id)
    : messages.some(message => !message.isOwn && message.sender === person.name)) : [];
  const timeline = useRef<HTMLDivElement>(null);

  const latestId = messages.at(-1)?.id;
  useEffect(() => {
    const node = timeline.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [conversation.id, latestId]);

  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden">
      <ConversationHeader
        conversation={conversation}
        headingRef={headingRef}
        onBack={onBack}
        onAction={onAction}
        isDraft={isDraft}
      />
      <div ref={timeline} tabIndex={0} className={`min-h-0 min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-4 md:px-6 ${timelineFocus}`} role="log" aria-label={`Messages with ${conversation.name}`} aria-live="polite">
        <div className="flex w-full flex-col gap-6">
          {onLoadEarlier && <div className="text-center"><Button variant="secondary" onPress={onLoadEarlier}>Load earlier messages</Button></div>}
          {failed && <div role="alert" className="text-center">Could not load or update messages. <Button variant="secondary" onPress={onRetry}>Try again</Button></div>}
          {loading && <p role="status" className="text-center">Loading messages…</p>}
          {!loading && !failed && messages.length === 0 ? (
            <p className={`m-0 py-6 text-center ${emptyText}`}>
              {conversation.isGroup ? "Group created. Send the first message." : `Start a conversation with ${conversation.name}.`}
            </p>
          ) : dateGroups.map(group => (
            <div key={group.messages[0].id} className="flex flex-col gap-3">
              <p className={`m-0 text-center ${detailText}`}>
                {group.date}
              </p>
              <div className="flex flex-col">
                {group.messages.map((message, index) => {
                  const time = timeFormatter.format(new Date(message.sentAt));
                  const previous = group.messages[index - 1];
                  const sameSender = previous
                    && previous.isOwn === message.isOwn
                    && previous.sender === message.sender;
                  const spacing = !previous ? "" : sameSender ? "mt-2" : "mt-4";

                  const images = message.attachments?.filter(attachment => ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"].includes(attachment.file.type) && attachment.file instanceof File) ?? [];
                  const files = message.attachments?.filter(attachment => !images.includes(attachment)) ?? [];
                  const quoted = message.replyToId ? messagesById.get(message.replyToId) : undefined;
                  return (
                    <div key={message.id} className={spacing}>
                      <MessageBubble
                        id={message.id}
                        sender={message.sender}
                        sentDateLabel={group.date}
                        timestamp={message.editedAt ? `${time} · Edited` : time}
                        variant={message.isOwn ? "outgoing" : "incoming"}
                        direction="auto"
                        leading={conversation.isGroup && !message.isOwn && !sameSender ? <Avatar src={conversation.avatarSrc} size={32} alt="" /> : undefined}
                        contentLeading={conversation.isGroup && !message.isOwn ? <span className={detailText}>{message.sender}</span> : undefined}
                        onReply={conversation.live ? undefined : () => setComposition({ kind: "reply", message })}
                        media={message.attachments?.length ? message.attachments.map(attachment => images.includes(attachment) && attachment.file instanceof File
                          ? <MessageImage key={attachment.id} source={attachment.file} alt={attachment.file.name} />
                          : <MessageAttachmentCard key={attachment.id} attachment={attachment} inBubble />) : undefined}
                        hasCaption={Boolean(message.text.trim() || quoted)}
                        mediaMetadata={files.length ? "below" : "overlay"}
                      >
                        {quoted && <MessageQuote message={quoted} />}
                        <MentionText text={message.text} people={mentionPeople} />
                      </MessageBubble>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <MessageComposer
        name={conversation.name}
        live={conversation.live}
        onSend={onSend}
        composition={composition}
        mentionPeople={mentionPeople}
        onCancelComposition={() => setComposition(null)}
        onEditText={text => setComposition(current => current?.kind === "edit" ? { ...current, text } : current)}
        onSaveEdit={(id, text) => {
          onEdit(id, text);
          setComposition(null);
        }}
      />
    </div>
  );
}
