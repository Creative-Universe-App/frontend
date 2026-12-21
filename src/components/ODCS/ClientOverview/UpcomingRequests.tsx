import { Upcoming } from "@/components/Home";
import { upcomingItems } from "./overview.data";

export default function UpcomingRequests() {
  return <Upcoming id="odcs-upcoming-heading" items={upcomingItems} />;
}
