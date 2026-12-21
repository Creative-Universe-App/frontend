import { Upcoming } from "@/components/Home";
import { upcomingAgenda } from "./overview.data";

export default function UpcomingRequests() {
  return <Upcoming id="odcs-upcoming-heading" items={upcomingAgenda.map(item => ({
    id: item.id,
    title: item.name,
    description: `${item.service} · ${item.kind}`,
    schedule: item.schedule,
  }))} />;
}
