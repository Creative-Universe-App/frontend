import { deliveryItems } from "./overview.data";
import OverviewList from "./OverviewList";

export default function RecentDeliveries() {
  return <OverviewList headingId="odcs-deliveries-heading" title="Recent Deliveries" items={deliveryItems} />;
}
