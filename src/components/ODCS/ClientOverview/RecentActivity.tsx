import { activityItems } from "./overview.data";
import OverviewList from "./OverviewList";

export default function RecentActivity() {
  return <OverviewList headingId="odcs-activity-heading" title="Recent Activity" items={activityItems} />;
}
