"use client";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { AttentionItemData } from "./attention.types";
import AttentionItem from "./AttentionItem";
import styles from "./AttentionList.module.css";

const surface = style({
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: { default: "gray-200", forcedColors: "ButtonBorder" },
  borderRadius: "default",
  backgroundColor: "base",
});

export default function AttentionList({ items, headingId }: { items: readonly AttentionItemData[]; headingId: string }) {
  return (
    <div className={surface}>
      <ul className={styles.list} aria-labelledby={headingId}>
        {items.map(item => <AttentionItem key={item.id} item={item} />)}
      </ul>
    </div>
  );
}
