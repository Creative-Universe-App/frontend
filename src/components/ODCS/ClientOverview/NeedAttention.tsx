import { attentionItems } from "./overview.data";
import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import css from "./Overview.module.css";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function NeedAttention() {
  return <CompactSection headingId="odcs-attention-heading" title="Need Attention">
    <div className={style({ borderWidth: 1, borderStyle: "solid", borderColor: { default: "gray-200", forcedColors: "ButtonBorder" }, borderRadius: "default", backgroundColor: "base" })}>
      <ul className={css.attentionList} aria-labelledby="odcs-attention-heading">
        {attentionItems.map(item => {
          const Icon = icons[item.service];
          return <li className={`${css.attentionRow} ${css.actionableRow}`} key={item.id}>
            <span className={css.attentionIcon} aria-hidden="true"><Icon /></span>
            <span className={css.attentionText}>
              <span className={style({ font: "ui" })}>{item.name}</span>
              <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.service} · {item.action}</span>
            </span>
            <LinkButton href={`#odcs-my-requests?request=${encodeURIComponent(item.id)}`} variant="secondary" size="S" aria-label={`Lihat detail ${item.name}`}>Lihat detail</LinkButton>
          </li>;
        })}
      </ul>
    </div>
  </CompactSection>;
}
