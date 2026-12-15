import AttentionList from "./AttentionList";
import AttentionDisclosure from "@/components/AttentionDisclosure";
import type { HomeRole } from "../home.types";
import type { AttentionItemData } from "./attention.types";
import { attentionItems } from "./attention.data";

interface AttentionPanelProps {
  items?: readonly AttentionItemData[];
  role?: HomeRole;
  headingId?: string;
  isCollapsible?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (next: boolean) => void;
}

export default function AttentionPanel({ items = attentionItems, role = "creative", headingId = "attention-heading", isCollapsible = true, isExpanded, onExpandedChange }: AttentionPanelProps = {}) {
  if (items.length === 0) return null;
  return (
    <AttentionDisclosure
      headingId={headingId}
      title="Need Attention"
      count={items.length}
      countLabel={items.length === 1 ? "item" : "items"}
      preferenceKey={`personal:${role}`}
      isCollapsible={isCollapsible}
      isExpanded={isExpanded}
      onExpandedChange={onExpandedChange}
    >
      <AttentionList items={items} isNeutral={role === "user"} />
    </AttentionDisclosure>
  );
}
