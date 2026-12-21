import { draftItems } from "./overview.data";
import OverviewList from "./OverviewList";

export default function DraftRequests() {
  return <OverviewList headingId="odcs-draft-summary-heading" title="Draft Request" items={draftItems} />;
}
