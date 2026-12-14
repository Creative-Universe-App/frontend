"use client";

import { useState, type ReactNode } from "react";
import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import styles from "./MessageBubbleStructure.module.css";
import { useBubbleLongPress } from "./useBubbleLongPress";

interface MessageBubbleProps {
  id: string;
  sender: string;
  sentDateLabel: string;
  timestamp: string;
  children?: ReactNode;
  media?: ReactNode;
  hasCaption?: boolean;
  mediaMetadata?: "overlay" | "below";
  variant?: "incoming" | "outgoing";
  direction?: "ltr" | "rtl" | "auto";
  isVirtualized?: boolean;
  leading?: ReactNode;
  contentLeading?: ReactNode;
  tail?: ReactNode;
  overlay?: ReactNode;
  secondaryAction?: ReactNode;
  addon?: ReactNode;
  isForwarded?: boolean;
  onReply?: () => void;
}

type ContentProps = Pick<MessageBubbleProps, "sender" | "sentDateLabel" | "timestamp" | "children" | "contentLeading" | "media" | "hasCaption" | "mediaMetadata"> & {
  direction: NonNullable<MessageBubbleProps["direction"]>;
};

const bodyText = style({ font: "body" });
const timeText = style({ font: "detail-sm", color: "neutral-subdued" });
const incomingSurface = style({ backgroundColor: "gray-100", color: "neutral", borderRadius: "lg" });
const outgoingSurface = style({ backgroundColor: "layer-2", color: "neutral", borderRadius: "lg" });
const forwardedColor = style({ color: "neutral-subdued" });

function BubbleContent({ sender, sentDateLabel, timestamp, children, direction, contentLeading, media, hasCaption, mediaMetadata }: ContentProps) {
  return (
    <div className={styles.content} dir={direction} data-media-only={media && !hasCaption ? "true" : undefined} data-media-metadata={media && !hasCaption ? mediaMetadata : undefined}>
      <div className="message-bubble-copyable-text" data-pre-plain-text={`[${timestamp}, ${sentDateLabel}] ${sender}: `}>
        <div className="message-bubble-content-leading">{contentLeading}</div>
        {media && <div className={styles.media}>{media}</div>}
        <div className={`message-bubble-text-flow ${bodyText}`} hidden={Boolean(media && !hasCaption)}>
          <span className={styles.selectableText} data-testid="selectable-text" dir={direction}>
            <span>{children}</span>
          </span>
          <span className="message-bubble-spacer-slot">
            <span className={styles.metadataSpacer} aria-hidden="true">
              <span className={timeText}>{timestamp}</span>
            </span>
          </span>
        </div>
      </div>
      <div className={styles.metadataSlot}>
        <div className={styles.metadata} data-testid="msg-meta">
          <span dir="auto"><span className={timeText}>{timestamp}</span></span>
        </div>
      </div>
    </div>
  );
}

function BubbleActions({ isForwarded, secondaryAction }: Pick<MessageBubbleProps, "isForwarded" | "secondaryAction">) {
  return (
    <div className={styles.actions} data-testid="message-bubble-actions">
      <div className="message-bubble-primary-action-slot">
        <div className={`${styles.forwardedIndicator} ${forwardedColor}`} role="img" aria-label="Forwarded message" title="Forwarded message" hidden={!isForwarded}>
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" height="20" width="20" preserveAspectRatio="xMidYMid meet" fill="currentColor">
              <path fill="currentColor" d="M14 5l7 7-7 7v-5H8c-2 0-3 1-4 3 0-5 2-8 7-8h3z" />
            </svg>
          </span>
        </div>
      </div>
      <div className="message-bubble-secondary-action-slot"><div>{secondaryAction}</div></div>
    </div>
  );
}

export default function MessageBubble({
  id, sender, sentDateLabel, timestamp, children, media, hasCaption = true, mediaMetadata = "overlay", variant = "incoming", direction = "ltr",
  isVirtualized = false, leading, contentLeading, tail, overlay, secondaryAction, addon, isForwarded = false, onReply,
}: MessageBubbleProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const longPress = useBubbleLongPress(() => setMenuOpen(true));

  return (
    <div className={styles.root} data-testid="message-bubble" data-variant={variant}>
      <div className="message-bubble-row" tabIndex={-1} role="row">
        <div className="message-bubble-message" tabIndex={-1} data-id={id} data-testid={`conv-msg-${id}`}>
          <div className="message-bubble-virtualization-layer" data-virtualized={String(isVirtualized)}>
            <div className="message-bubble-item-shell">
              <div className={styles.item}>
                <span className="message-bubble-leading-slot">{leading}</span>
                <div className={styles.container} data-testid="msg-container">
                  <div className={`${styles.bubble} ${variant === "outgoing" ? outgoingSurface : incomingSurface}`} data-menu-open={menuOpen || undefined} {...longPress}>
                    <div className="message-bubble-sender-frame">
                      <span aria-label={`${sender}:`} />
                      <div className="message-bubble-content-slot">
                        <BubbleContent
                          sender={sender}
                          sentDateLabel={sentDateLabel}
                          timestamp={timestamp}
                          direction={direction}
                          contentLeading={contentLeading}
                          media={media}
                          hasCaption={hasCaption}
                          mediaMetadata={mediaMetadata}
                        >
                          {children}
                        </BubbleContent>
                      </div>
                      <span className={styles.tailSlot}>{tail}</span>
                      <div className={styles.overlaySlot}>{overlay}</div>
                    </div>
                    <div className={`${styles.contextMenu} ${variant === "outgoing" ? outgoingSurface : incomingSurface}`}>
                      <ActionMenu
                        aria-label="Message actions"
                        size="S"
                        align="end"
                        isQuiet
                        isOpen={menuOpen}
                        onOpenChange={setMenuOpen}
                        disabledKeys={onReply ? [] : ["reply"]}
                      >
                        <MenuItem id="reply" onAction={onReply}>Reply</MenuItem>
                      </ActionMenu>
                    </div>
                  </div>
                  <BubbleActions isForwarded={isForwarded} secondaryAction={secondaryAction} />
                </div>
                <div className={styles.addonSlot} data-testid="addon-bubble-container">{addon}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
