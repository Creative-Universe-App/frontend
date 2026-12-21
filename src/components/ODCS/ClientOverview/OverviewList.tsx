import FileUser from "@react-spectrum/s2/icons/FileUser";
import ReviewLink from "@react-spectrum/s2/icons/ReviewLink";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import css from "./Overview.module.css";

type Item = { title: string; description: string; icon?: "file" | "review" };

export default function OverviewList({ headingId, title, items }: { headingId: string; title: string; items: readonly Item[] }) {
  return <CompactSection headingId={headingId} title={title}>
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
      <ul className={css.attentionList} aria-labelledby={headingId}>
        {items.map(item => <li className={css.attentionRow} key={item.title}>
          <span className={css.attentionIcon} aria-hidden="true">{item.icon === "review" ? <ReviewLink /> : <FileUser />}</span>
          <span className={css.attentionText}>
            <span className={style({ font: "ui" })}>{item.title}</span>
            <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.description}</span>
          </span>
        </li>)}
      </ul>
    </div>
  </CompactSection>;
}
