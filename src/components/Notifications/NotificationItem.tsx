import { memo, useId, useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Image } from "@react-spectrum/s2/Image";
import ChevronDown from "@react-spectrum/s2/icons/ChevronDown";
import ChevronUp from "@react-spectrum/s2/icons/ChevronUp";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import ListItemAvatar from "@/components/ListItemAvatar";
import ListItemContainer from "@/components/ListItemContainer";
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import type { Notification } from "./notifications.types";
import styles from "./NotificationItem.module.css";

interface NotificationItemProps {
  item: Notification;
  useReferenceAssets: boolean;
  usePageTypography?: boolean;
  showReadStatus?: boolean;
  isCompact: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const rowStyle = style({
  paddingY: 12,
});

const readStyle = style({ backgroundColor: { default: "transparent", ":hover": "gray-100" } });
const unreadStyle = style({ backgroundColor: { default: "gray-50", ":hover": "gray-100" } });
const unreadText = style({ fontWeight: "bold" });
const imageStyle = style({width: 40, borderRadius: "default"});
const headerStyle = style({display: "flex", alignItems: "start", gap: 12});
const artworkStyle = style({width: 40, flexShrink: 0});
const bodyStyle = style({flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4});
const messageStyle = style({font: {default: "ui-xs", md: "ui-sm"}, margin: 0});
const timeStyle = style({font: "detail-sm", margin: 0});
const pageMessage = style({ font: "body-sm" });
const pageTime = style({ font: "detail-sm", color: "neutral-subdued" });
const actionsStyle = style({display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0});
const previewStyle = style({marginTop: 12});

function NotificationItem({item, useReferenceAssets, isCompact, usePageTypography = false, showReadStatus = true, onToggleRead, onDismiss}: NotificationItemProps) {
  const project = item.project;
  const isExpandable = project !== undefined;
  const notificationType = isExpandable ? "expandable" : "standard";
  const [expanded, setExpanded] = useState(false);
  const isExpanded = isExpandable && expanded;
  const previewId = useId();
  const containerId = `notificationContainer_${item.id}_${previewId}`;
  const actionSize = isCompact ? "S" : "M";
  const readStatus = item.isRead ? "Read" : "Unread";
  const stateStyle = !showReadStatus || item.isRead
    ? readStyle
    : unreadStyle;
  const unreadEmphasis = showReadStatus && !item.isRead ? unreadText : undefined;
  const reference = isCompact && useReferenceAssets ? item.mobileReference : undefined;
  const displayName = reference?.name ?? item.name;
  const displayMessage = reference?.message ?? item.message;
  // In compact rows, expandable notifications always use project artwork.
  // The stack and expanded preview share one image selection, including fallbacks.
  const stackImages = isCompact && project
    ? (reference?.stackImages?.length ? reference.stackImages : project.images.length ? project.images : [item.image]).slice(0, 4)
    : [];
  const usesStack = isCompact && isExpandable;
  const image = item.imageType === "avatar" ? (
    <Avatar src={item.image} size={40} alt="" />
  ) : (
    <Image src={item.image} alt="" width={160} height={160}
      styles={imageStyle} />
  );
  const actions = (
    <NotificationActions name={displayName} isRead={item.isRead} size={actionSize} isCompact={isCompact}
      onToggleRead={() => onToggleRead(item.id)} onDismiss={() => onDismiss(item.id)} />
  );

  const content = (
    <>
      <div className={isCompact
        ? `notification-header-box ${styles.header}`
        : headerStyle}>
        {isCompact ? (
          usesStack ? (
            <ListItemAvatar as="div" variant="stack"
              images={stackImages}
              fallbackImages={project?.images}
              fallbackSrc={item.image}
              profileBadge={reference?.avatar}
              appBadge={reference?.serviceIcon} />
          ) : (
            <ListItemAvatar as="div" variant="default"
              src={reference?.avatar ?? item.image}
              fallbackSrc={item.image}
              shape={reference || item.imageType === "avatar" ? "circle" : "rounded"}
              appBadge={reference?.serviceIcon} />
          )
        ) : (
          <div className={artworkStyle}>{image}</div>
        )}
        <div className={isCompact
          ? `notification-body ${styles.body}`
          : bodyStyle}>
          {isCompact ? (
            <>
              <div className={`content ${styles.content} ${usePageTypography ? pageMessage : styles.referenceMessage}`} id={`content_${containerId}`}>
                <div><a href="#" onClick={event => event.preventDefault()}>{displayName}</a>{" "}{displayMessage}</div>
              </div>
              <div className={`time-string ${styles.time} ${usePageTypography ? pageTime : styles.referenceTime}`}><span>{item.time}</span></div>
            </>
          ) : (
            <>
              <p className={usePageTypography ? pageMessage : messageStyle}>
                <span className={unreadEmphasis}>{item.name}</span>{" "}{item.message}
              </p>
              <p className={usePageTypography ? pageTime : timeStyle}>{item.time}</p>
            </>
          )}
          {!isCompact && showReadStatus && <span role="status" className="sr-only">{displayName}: {readStatus}</span>}
        </div>
        <div className={isCompact ? `morediv ${styles.actions}` : actionsStyle}>
          {isCompact ? <div role="none"><div>{actions}</div></div> : actions}
          {isExpandable && (
            <ActionButton size={actionSize} isQuiet UNSAFE_className={isCompact ? `${isExpanded ? "chevron-box-open " : ""}chevron-box chevronbutton ${styles.chevronButton} ` : undefined} aria-expanded={isExpanded} aria-controls={previewId}
              aria-label={isExpanded ? "Collapse project preview" : "Expand project preview"}
              onPress={() => setExpanded(value => !value)}>
              {isCompact
                ? (
                  <svg className={`spectrum-Icon spectrum-Icon--sizeS rotate-chevron-image ${styles.chevronIcon}`} viewBox="0 0 36 36" focusable="false" aria-hidden="true">
                    <path d="M12 18a1.988 1.988 0 0 0 .585 1.409l7.983 7.98a2 2 0 1 0 2.871-2.772l-.049-.049L16.819 18l6.572-6.57a2 2 0 0 0-2.773-2.87l-.049.049-7.983 7.98A1.988 1.988 0 0 0 12 18z" />
                  </svg>
                )
                : (isExpanded ? <ChevronUp /> : <ChevronDown />)}
            </ActionButton>
          )}
        </div>
      </div>
      {project && (isCompact ? (
        <NotificationPreview id={previewId} project={project} isCompact
          hidden={!isExpanded}
          referenceImages={stackImages} referenceTitle={reference?.projectTitle} />
      ) : (
        <div id={previewId} hidden={!isExpanded}>
          {isExpanded && (
            <div className={previewStyle}>
              <NotificationPreview project={project} />
            </div>
          )}
        </div>
      ))}
    </>
  );

  if (isCompact) {
    return (
      <ListItemContainer as="article"
        id={containerId}
        className={`notification-container ${styles.container} ${stateStyle}`}
        data-notification-type={notificationType}
        data-read={showReadStatus ? item.isRead : undefined}
        data-expanded={isExpanded}
        tabIndex={0}
        aria-label={`${displayName} ${displayMessage} ${item.time}${showReadStatus ? `, ${readStatus}` : ""}`}>
        <div className={`${isExpandable ? "multiple-icons-timeline multiple-icons-timeline-on-mobile" : "notification-timeline"} ${styles.timeline}`}>
          {content}
        </div>
      </ListItemContainer>
    );
  }

  return (
    <article className={`notification-standard-row ${styles.standardRow} ${rowStyle} ${stateStyle}`}>
      {content}
    </article>
  );
}

export default memo(NotificationItem);
