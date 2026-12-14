import { useState, type Ref } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { AlertDialog, DialogContainer } from "@react-spectrum/s2/AlertDialog";
import { Avatar } from "@react-spectrum/s2/Avatar";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { MessageActionMenu } from "../MessageActions";
import type { Conversation, ConversationAction } from "../messages.types";
import styles from "./ConversationHeader.module.css";

interface ConversationHeaderProps {
  conversation: Conversation;
  headingRef: Ref<HTMLHeadingElement>;
  onBack: () => void;
  onAction: (action: ConversationAction, item: Conversation) => void;
  isDraft: boolean;
}

const headerSurface = style({ backgroundColor: "layer-2", borderColor: "gray-200" });
const nameText = style({ font: "title", margin: 0 });
const subtitleText = style({ font: "detail-sm", color: "neutral-subdued", margin: 0 });

export default function ConversationHeader({
  conversation,
  headingRef,
  onBack,
  onAction,
  isDraft,
}: ConversationHeaderProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const subtitle = conversation.isGroup
    ? conversation.memberIds
      ? `${conversation.memberIds.length + 1} members`
      : "Group conversation"
    : "Direct message";

  function handleAction(action: ConversationAction) {
    if (action === "delete") {
      setDeleteOpen(true);
      return;
    }
    onAction(action, conversation);
  }

  return (
    <header className={`flex min-h-14 w-full shrink-0 items-center gap-2 rounded-t-xl border border-solid px-4 py-1.5 md:rounded-none md:border-0 md:border-b md:px-6 ${headerSurface}`}>
      <div className="shrink-0 md:hidden">
        <ActionButton size="M" isQuiet aria-label="Back to messages" onPress={onBack}>
          <ChevronLeft />
        </ActionButton>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="shrink-0">
          <Avatar src={conversation.avatarSrc} size={32} alt="" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 ref={headingRef} tabIndex={-1} className={`truncate ${nameText}`}>
            {conversation.name}
          </h2>
          <p className={`truncate ${subtitleText}`}>
            {subtitle}
          </p>
        </div>
      </div>
      {!isDraft && (
        <div className={`shrink-0 ${styles.actionMenu}`}>
          <MessageActionMenu item={conversation} onAction={handleAction} />
        </div>
      )}
      <DialogContainer onDismiss={() => setDeleteOpen(false)}>
        {deleteOpen && (
          <AlertDialog
            variant="destructive"
            title="Delete conversation?"
            cancelLabel="Cancel"
            primaryActionLabel="Delete"
            autoFocusButton="cancel"
            onPrimaryAction={() => {
              setDeleteOpen(false);
              onAction("delete", conversation);
            }}
          >
            This will remove the conversation with {conversation.name} from this prototype, including its messages.
          </AlertDialog>
        )}
      </DialogContainer>
    </header>
  );
}
