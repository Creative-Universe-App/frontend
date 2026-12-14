import { NotificationBadge } from "@react-spectrum/s2/ActionButton";
import { Button } from "react-aria-components";
import { Avatar } from "@react-spectrum/s2/Avatar";
import ListItemAvatar from "@/components/ListItemAvatar";
import ListItemContainer from "@/components/ListItemContainer";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation } from "./messages.types";
import styles from "./MessageItem.module.css";

interface MessageItemProps {
  item: Conversation;
  onOpen: () => void;
  isSelected?: boolean;
  showPin?: boolean;
  showInteractionFeedback?: boolean;
  density?: "regular" | "compact";
  isMobilePreview?: boolean;
}

const rowStyle = style<{ isFocusVisible: boolean }>({
  display: "flex",
  paddingX: 16,
  outlineColor: "focus-ring",
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  outlineWidth: 2,
  outlineOffset: -2,
});

const regularRowStyle = style({ alignItems: "start", gap: 12, paddingY: 12 });
const compactRowStyle = style({ alignItems: "center", paddingY: 8, minHeight: 56 });

const regularTextStyle = style({
  flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4,
});
const compactTextStyle = style({
  flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2,
});
const regularMetaStyle = style({
  display: "flex", flexDirection: "column", alignItems: "end", gap: 4, flexShrink: 0,
});
const compactMetaStyle = style({
  display: "flex", flexDirection: "column", alignItems: "end", gap: 2, flexShrink: 0, minWidth: 24,
});

const idleStyle = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "transparent", isHovered: "gray-100", isPressed: "gray-200" },
});

const noTapHighlight = style({ disableTapHighlight: true });

const selectedStyle = style<{ isHovered: boolean; isPressed: boolean }>({
  backgroundColor: { default: "accent-subtle", isHovered: "accent-200", isPressed: "accent-300" },
  borderRadius: "default",
});

const selectionIndicator = style({ backgroundColor: "accent", borderRadius: "full" });
const avatarWrapper = style({ display: "block", width: 40, flexShrink: 0 });
const compactReadName = style({ font: "ui", fontWeight: "medium" });
const compactUnreadName = style({ font: "ui", fontWeight: "bold" });
const regularName = style({ font: "ui" });
const compactPreview = style({ font: "body-sm", color: "neutral-subdued" });
const compactDetail = style({ font: "detail-sm", color: "neutral-subdued" });
const regularDetail = style({ font: "detail" });
const pinIcon = iconStyle({ size: "S", color: "neutral" });

export default function MessageItem({ item, onOpen, isSelected = false, showPin = false, showInteractionFeedback = true, density = "regular", isMobilePreview = false }: MessageItemProps) {
  const isPinned = showPin && item.isPinned;
  const isCompact = density === "compact";

  if (isMobilePreview) {
    return (
      <ListItemContainer as="button"
        className={`message-container ${styles.container}`}
        aria-label={`${item.name}, ${item.isRead ? "Read" : "Unread"}, ${item.time}, ${item.preview}`}
        onPress={onOpen}
        data-conversation-id={item.id}
        data-read={item.isRead}
      >
        <ListItemAvatar variant="default" src={item.avatarSrc} />
        <span className={`message-body ${styles.body}`}>
          <span className={`message-sender ${styles.sender}`}>{item.name}</span>
          <span className={`message-preview ${styles.preview}`}>{item.preview}</span>
        </span>
        <span className={`message-meta ${styles.meta}`}>
          <span className={`message-time ${styles.time}`}>{item.time}</span>
          {!item.isRead && (
            <span className={`message-unread-indicator ${styles.unreadIndicator}`} aria-hidden="true">
              <NotificationBadge UNSAFE_className={`message-unread-dot ${styles.unreadDot}`} />
            </span>
          )}
        </span>
      </ListItemContainer>
    );
  }

  return (
    <Button
      aria-label={`${item.name}, ${isPinned ? "Pinned, " : ""}${item.isRead ? "Read" : "Unread"}, ${item.time}, ${item.preview}`}
      onPress={onOpen}
      data-conversation-id={item.id}
      aria-current={isSelected ? "true" : undefined}
      className={state => {
        const interaction = {
          isHovered: showInteractionFeedback && state.isHovered,
          isPressed: showInteractionFeedback && state.isPressed,
        };
        return `${rowStyle(state)} ${isCompact ? `${compactRowStyle} gap-2` : regularRowStyle} ${isSelected ? selectedStyle(interaction) : idleStyle(interaction)} ${showInteractionFeedback ? "" : noTapHighlight} relative w-full cursor-pointer text-left text-inherit`;
      }}
    >
      {isSelected && (
        <span aria-hidden="true" className={`absolute inset-y-3 start-0 w-0.5 ${selectionIndicator}`} />
      )}
      {isCompact ? (
        <Avatar src={item.avatarSrc} size={48} alt="" />
      ) : (
        <span className={avatarWrapper}>
          <Avatar src={item.avatarSrc} size={40} alt="" />
        </span>
      )}
      <span className={isCompact ? compactTextStyle : regularTextStyle}>
        <span className={`truncate ${isCompact ? (item.isRead ? compactReadName : compactUnreadName) : `${regularName} ${item.isRead ? "font-normal" : "font-semibold"}`}`}>{item.name}</span>
        <span className={isCompact
          ? `truncate ${compactPreview}`
          : `truncate ${regularDetail} ${item.isRead ? "font-normal" : "font-medium"}`
        }>{item.preview}</span>
      </span>
      <span className={isCompact ? `${compactMetaStyle} ${styles.compactMetadata}` : regularMetaStyle}>
        <span className={isCompact ? `min-h-[18px] ${compactDetail}` : regularDetail}>{item.time}</span>
        <span className={`flex items-center justify-end gap-1 ${isCompact ? "min-h-[21px]" : "min-h-3"}`}>
          {isPinned && <PinOn aria-hidden="true" styles={isCompact ? pinIcon : undefined} />}
          {!item.isRead && <span className="flex h-3 w-3 items-center justify-center"><NotificationBadge /></span>}
          {!item.isRead || isPinned ? null : <span className="h-3 w-3" />}
        </span>
      </span>
    </Button>
  );
}
