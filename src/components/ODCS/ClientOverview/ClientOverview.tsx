import DraftRequests from "./DraftRequests";
import ActiveRequests from "./ActiveRequests";
import NeedAttention from "./NeedAttention";
import RecentActivity from "./RecentActivity";
import RecentDeliveries from "./RecentDeliveries";
import UpcomingRequests from "./UpcomingRequests";
import RequestDistribution from "./RequestDistribution";
import SummaryMetrics from "./SummaryMetrics";
import css from "./Overview.module.css";

export default function ClientOverview() {
  return <div className={css.overviewSections}>
    <SummaryMetrics />
    <NeedAttention />
    <ActiveRequests />
    <div className={css.overviewColumns}>
      <UpcomingRequests />
      <RequestDistribution />
    </div>
    <RecentDeliveries />
    <DraftRequests />
    <RecentActivity />
  </div>;
}
