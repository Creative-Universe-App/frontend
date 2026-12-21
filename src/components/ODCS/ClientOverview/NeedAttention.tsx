import { attentionItems } from "./overview.data";
import OverviewList from "./OverviewList";

export default function NeedAttention() {
  return <OverviewList headingId="odcs-attention-heading" title="Need Attention" items={attentionItems} />;
}
