import { ActionMenu, MenuItem, Text } from "@react-spectrum/s2/ActionMenu";
import { Button } from "react-aria-components";
import Archive from "@react-spectrum/s2/icons/Archive";
import Delete from "@react-spectrum/s2/icons/Delete";
import PinOn from "@react-spectrum/s2/icons/PinOn";
import PinOff from "@react-spectrum/s2/icons/PinOff";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { Conversation, ConversationAction } from "./messages.types";

interface MessageActionsProps {
  item: Conversation;
  onAction: (action: ConversationAction) => void;
}

function getActions(item: Conversation) {
  const pin = { id: "pin" as const, label: item.isPinned ? "Unpin" : "Pin", Icon: item.isPinned ? PinOff : PinOn };
  const archive = { id: "archive" as const, label: item.isArchived ? "Unarchive" : "Archive", Icon: Archive };
  if (item.live) return [archive];
  const remove = { id: "delete" as const, label: "Delete", Icon: Delete };
  return item.isArchived ? [archive, remove] : [pin, archive, remove];
}

const railStyle = style({
  font: "ui-xs",
  outlineColor: "focus-ring",
  outlineStyle: { default: "none", ":focus-visible": "solid" },
  outlineWidth: 2,
  outlineOffset: -2,
});
const actionStyle = style<{ isPressed: boolean; isDestructive: boolean }>({
  backgroundColor: { default: "transparent", isPressed: "gray-200" },
  color: { default: "neutral", isDestructive: "negative" },
});
const neutralIcon = iconStyle({ size: "L", color: "neutral" });
const destructiveIcon = iconStyle({ size: "L", color: "negative" });

export const ACTION_WIDTH = 64;

export function MessageActionMenu({ item, onAction }: MessageActionsProps) {
  return (
    <ActionMenu isQuiet size="M" aria-label={`More actions for ${item.name}`}>
      {getActions(item).map(({ id, label, Icon }) => (
        <MenuItem key={id} id={id} textValue={label} onAction={() => onAction(id)}>
          <Icon />
          <Text slot="label">{label}</Text>
        </MenuItem>
      ))}
    </ActionMenu>
  );
}

export function MessageActions({ item, onAction }: MessageActionsProps) {
  return (
    <>
      {getActions(item).map(({ id, label, Icon }) => (
        <Button
          key={id}
          aria-label={`${label} ${item.name}`}
          onPress={() => onAction(id)}
          className={state => `flex w-[64px] shrink-0 flex-col items-center justify-center gap-1 ${railStyle} ${actionStyle({ ...state, isDestructive: id === "delete" })}`}
        >
          <Icon styles={id === "delete" ? destructiveIcon : neutralIcon} />
          <span>{label}</span>
        </Button>
      ))}
    </>
  );
}
