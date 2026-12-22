import { Link } from "react-aria-components";
import FileText from "@react-spectrum/s2/icons/FileText";
import Filmstrip from "@react-spectrum/s2/icons/Filmstrip";
import Camera from "@react-spectrum/s2/icons/Camera";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { Upcoming } from "@/components/Home";
import { upcomingAgenda } from "./overview.data";

import css from "./Overview.module.css";

const icons = { Design: FileText, Video: Filmstrip, Photo: Camera };

export default function UpcomingRequests() {
  return <Upcoming id="odcs-upcoming-heading" datePosition="leading" items={upcomingAgenda.map(item => ({
    id: item.id,
    title: item.kind,
    description: item.name,
    schedule: item.schedule,
  }))} renderItem={entry => {
    const agenda = upcomingAgenda.find(item => item.id === entry.id);
    if (!agenda) return null;
    const Icon = icons[agenda.service];
    const [day, month] = agenda.schedule.day.split(" ");
    return <li key={agenda.id}>
      <Link className={css.upcomingLink} href={`#odcs-my-requests?request=${encodeURIComponent(agenda.requestId)}`}>
        <span className={`${css.upcomingDate} ${style({ backgroundColor: "gray-100", color: "neutral" })}`}>
          <span className={style({ font: "heading" })}>{day}</span>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{month}</span>
        </span>
        <span className={css.upcomingText}>
          <span className={`${css.upcomingTitle} ${style({ font: "ui-sm", fontWeight: "medium" })}`}><Icon aria-hidden="true" />{agenda.kind}</span>
          <span className={style({ font: "ui-xs" })}>{agenda.name}</span>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{agenda.service} · <span className={css.upcomingInlineDate}>{agenda.schedule.day} · </span>{agenda.schedule.time}</span>
          <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{agenda.involvement}</span>
        </span>
        <ChevronRight aria-hidden="true" />
      </Link>
    </li>;
  }} />;
}
