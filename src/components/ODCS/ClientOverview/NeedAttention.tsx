import { attentionItems } from "./overview.data";
import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import { Link } from "@react-spectrum/s2/Link";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { overviewSurface } from "./overview.styles";
import css from "./Overview.module.css";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function NeedAttention() {
  return <CompactSection headingId="odcs-attention-heading" title="Need Attention">
    <div className={overviewSurface}>
      <ul className={css.attentionList} aria-labelledby="odcs-attention-heading">
        {attentionItems.map(item => {
          const Icon = icons[item.service];
          return <li className={css.actionableRow} key={item.id}>
            <span className={style({ color: "neutral-subdued" })} aria-hidden="true"><Icon /></span>
            <span className={css.actionableText}>
              <span className={style({ font: "ui", fontWeight: "medium" })}>{item.name}</span>
              <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{item.service} · {item.action}</span>
            </span>
            <Link href={`#odcs-my-requests?request=${encodeURIComponent(item.id)}`} variant="secondary" isQuiet isStandalone aria-label={`Lihat detail ${item.name}`}>Lihat detail</Link>
          </li>;
        })}
      </ul>
    </div>
  </CompactSection>;
}
