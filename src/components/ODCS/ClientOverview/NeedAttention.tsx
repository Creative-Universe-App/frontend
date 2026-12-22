import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { iconStyle } from "@react-spectrum/s2/style" with { type: "macro" };
import { CompactSection } from "@/components/SectionHeader";
import { AttentionRow } from "@/components/Home/AttentionPanel/AttentionItem";
import attentionStyles from "@/components/Home/AttentionPanel/AttentionList.module.css";
import { attentionItems } from "./overview.data";
import { overviewSurface } from "./overview.styles";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function NeedAttention() {
  return <CompactSection headingId="odcs-attention-heading" title="Need Attention">
    <div className={overviewSurface}>
      <ul className={attentionStyles.list} aria-labelledby="odcs-attention-heading">
        {attentionItems.map(item => {
          const Icon = icons[item.service];
          return <AttentionRow key={item.id} href={`#odcs-my-requests?request=${encodeURIComponent(item.id)}`}
            title={item.name} description={`${item.service} · ${item.action}`} icon={<Icon />}
            action={<ChevronRight styles={iconStyle({ size: "S" })} />} />;
        })}
      </ul>
    </div>
  </CompactSection>;
}
