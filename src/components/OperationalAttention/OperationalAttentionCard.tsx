"use client";

import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { Link } from "react-aria-components";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { OperationalItem } from "./operational.types";

const cardStyle = style<{ isHovered: boolean; isPressed: boolean; isFocusVisible: boolean }>({
  backgroundColor: { default: "layer-1", isHovered: "gray-100", isPressed: "gray-200" },
  borderRadius: "lg",
  outlineColor: { default: "focus-ring", forcedColors: "Highlight" },
  outlineWidth: 2,
  outlineOffset: 2,
  outlineStyle: { default: "none", isFocusVisible: "solid" },
  color: "neutral",
});
const countStyle = style({ font: "heading-xl", color: "heading" });
const titleStyle = style({ font: "ui", fontWeight: "medium" });
const chevronStyle = iconStyle({ size: "S", color: "neutral" });

export default function OperationalAttentionCard({ item }: { item: OperationalItem }) {
  return (
    <li className="min-w-0">
      <Link
        href={`/operational-attention/${item.id}`}
        aria-label={`${item.title}: ${item.count}. ${item.description}`}
        className={state => `flex h-full min-h-[104px] min-w-0 flex-col justify-between gap-2 border-0 p-3 no-underline ${cardStyle(state)}`}
      >
        <span className="flex items-start justify-between gap-1">
          <span className={`min-w-0 [overflow-wrap:anywhere] ${countStyle}`}>{item.count}</span>
          <span className="shrink-0" aria-hidden="true"><ChevronRight styles={chevronStyle} /></span>
        </span>
        <span className={`[overflow-wrap:anywhere] ${titleStyle}`}>{item.title}</span>
      </Link>
    </li>
  );
}
