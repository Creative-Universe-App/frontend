"use client";

import { Link } from "react-aria-components";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import FileUser from "@react-spectrum/s2/icons/FileUser";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle, style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ReactNode } from "react";
import type { AttentionItemData } from "./attention.types";
import styles from "./AttentionList.module.css";

interface AttentionRowProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
  action: ReactNode;
}

export function AttentionRow({ href, icon, title, description, action }: AttentionRowProps) {
  return (
    <li className={styles.item}>
      <Link href={href} className={styles.row} aria-label={`${title}, ${description}`}>
        <span className={styles.icon} aria-hidden="true">{icon}</span>
        <span className={styles.text}>
          <span className={style({ font: "ui" })}>{title}</span>
          <span className={`${style({ font: "ui-xs", color: "neutral-subdued" })} ${styles.description}`}>{description}</span>
        </span>
        <span className={styles.action} aria-hidden="true">{action}</span>
      </Link>
    </li>
  );
}

export default function AttentionItem({ item }: { item: AttentionItemData }) {
  return (
    <AttentionRow href={`/attention/${item.id}`} title={item.title} description={item.description}
      icon={item.id === "review-design-request" ? <ReviewLink /> : <FileUser />}
      action={<ChevronRight styles={iconStyle({ size: "S" })} />} />
  );
}
