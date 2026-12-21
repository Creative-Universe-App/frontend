import DraftRequests from "./DraftRequests";
import NeedAttention from "./NeedAttention";
import RecentActivity from "./RecentActivity";
import RecentDeliveries from "./RecentDeliveries";
import UpcomingRequests from "./UpcomingRequests";
import RequestDistribution from "./RequestDistribution";
import SummaryMetrics from "./SummaryMetrics";
import css from "./Overview.module.css";

export default function ClientOverview() {
  return <>
    <SummaryMetrics />
    <NeedAttention />
    <div className={css.overviewColumns}>
      <UpcomingRequests />
      <RequestDistribution />
    </div>
    <RecentDeliveries />
    <RecentActivity />
    <DraftRequests />
  </>;
}
