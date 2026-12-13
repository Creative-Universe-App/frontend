import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import SwipeableMessageItem from "./SwipeableMessageItem";
import type { Conversation, ConversationAction } from "../messages.types";

interface ConversationListProps {
  items: Conversation[];
  activeId?: string;
  isDesktop: boolean;
  openSwipeId: string | null;
  onOpenChange: (id: string, open: boolean) => void;
  onOpen: (id: string) => void;
  onAction: (action: ConversationAction, item: Conversation) => void;
  emptyMessage: string;
}

export default function ConversationList({ items, activeId, isDesktop, openSwipeId, onOpenChange, onOpen, onAction, emptyMessage }: ConversationListProps) {
  return (
    <div className="pb-3 pt-1 md:px-2">
      {items.length === 0 ? <p className={`px-3 py-6 text-center ${style({ font: "body-sm", color: "gray-700" })}`}>{emptyMessage}</p> : (
        <ul aria-label="Conversations" className="m-0 list-none p-0">
          {items.map(item => <li key={item.id}><SwipeableMessageItem item={item} isSelected={item.id === activeId} isDesktop={isDesktop} isOpen={openSwipeId === item.id} onOpenChange={onOpenChange} onOpen={onOpen} onAction={onAction} /></li>)}
        </ul>
      )}
    </div>
  );
}
