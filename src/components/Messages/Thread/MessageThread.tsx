import { useEffect, useMemo, useRef, useState, type Ref } from "react";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { ActionMenu, MenuItem, Text } from "@react-spectrum/s2/ActionMenu";
import { UserMessage } from "@react-spectrum/ai";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import MessageComposer from "./MessageComposer";
import MessageAttachmentCard from "./MessageAttachmentCard";
import ConversationHeader from "./ConversationHeader";
import type { Conversation, ConversationAction, MessageAttachment, MessageComposition, ThreadMessage } from "../messages.types";
import { getThreadMessages, messagePeople } from "../messages.data";
import { MessageQuote, MentionText } from "./MessageComposition";

interface MessageThreadProps {
  conversation: Conversation;
  onBack: () => void;
  headingRef: Ref<HTMLHeadingElement>;
  onSend: (text: string, attachments?: MessageAttachment[], replyToId?: string) => void;
  onEdit: (messageId: string, text: string) => void;
  onAction: (action: ConversationAction, item: Conversation) => void;
  isDraft: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const incomingMessageStyle = style({ maxWidth: "full", font: "body-sm" });
const outgoingMessageStyle = style({
  maxWidth: "full",
  font: "body-sm",
  backgroundColor: "transparent",
  paddingX: 0,
  paddingY: 0,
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
const detailText = style({ font: "ui-xs", color: "neutral-subdued" });

export default function MessageThread({ conversation, onBack, onSend, headingRef, onAction, isDraft, onEdit }: MessageThreadProps) {
  const messages = useMemo(() => getThreadMessages(conversation), [conversation]);
  const dateGroups = useMemo(() => groupMessagesByDate(messages), [messages]);
  const messagesById = useMemo(() => new Map(messages.map(message => [message.id, message])), [messages]);
  const [composition, setComposition] = useState<MessageComposition | null>(null);
  const mentionPeople = conversation.isGroup ? messagePeople.filter(person => conversation.memberIds
    ? conversation.memberIds.includes(person.id)
    : messages.some(message => !message.isOwn && message.sender === person.name)) : [];
  const timeline = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = timeline.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [conversation.id, messages.length]);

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
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          {messages.length === 0 ? (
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
                  const previous = group.messages[index - 1];
                  const sameSender = previous
                    && previous.isOwn === message.isOwn
                    && previous.sender === message.sender;
                  const spacing = !previous ? "" : sameSender ? "mt-2" : "mt-4";

                  const quoted = message.replyToId ? messagesById.get(message.replyToId) : undefined;
                  return (
                    <div key={message.id} className={`flex items-start gap-2 ${spacing} ${message.isOwn ? "justify-end" : "justify-start"}`}>
                      {!message.isOwn && <Avatar src={conversation.avatarSrc} size={32} alt="" />}
                      <div className={`flex min-w-0 max-w-[85%] flex-col gap-1 md:max-w-[75%] ${message.isOwn ? "items-end" : "items-start"}`}>
                        <div className="flex min-w-0 max-w-full items-center gap-1">
                          <span className={detailText}>
                            {message.isOwn ? "You" : message.sender} · {message.time}{message.editedAt ? " · Edited" : ""}
                          </span>
                          <div className="shrink-0">
                            <ActionMenu isQuiet size="S" aria-label={`Actions for message from ${message.sender}, ${message.time}`}>
                              <MenuItem id="reply" onAction={() => setComposition({ kind: "reply", message })}>
                                <Text slot="label">Reply</Text>
                              </MenuItem>
                              {message.isOwn && Boolean(message.text) && (
                                <MenuItem id="edit" onAction={() => setComposition({ kind: "edit", message, text: message.text })}>
                                  <Text slot="label">Edit message</Text>
                                </MenuItem>
                              )}
                            </ActionMenu>
                          </div>
                        </div>
                        {quoted && <MessageQuote message={quoted} />}
                        {message.text && (
                          <div className="min-w-0 max-w-full">
                            <UserMessage styles={message.isOwn ? outgoingMessageStyle : incomingMessageStyle}>
                              <span className="whitespace-pre-wrap [overflow-wrap:anywhere]"><MentionText text={message.text} people={mentionPeople} /></span>
                            </UserMessage>
                          </div>
                        )}
                        {Boolean(message.attachments?.length) && (
                          <ul aria-label="Message attachments" className="m-0 flex w-full max-w-[320px] min-w-0 flex-col gap-2 list-none p-0">
                            {message.attachments?.map(attachment => (
                              <li key={attachment.id} className="min-w-0">
                                <MessageAttachmentCard attachment={attachment} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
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
