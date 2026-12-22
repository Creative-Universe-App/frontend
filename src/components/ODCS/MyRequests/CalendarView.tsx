import { useState, type ReactNode } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ClientRequest } from "./requests.types";
import css from "./MyRequests.module.css";

export default function CalendarView({ rows, actions }: { rows: readonly ClientRequest[]; actions: (request: ClientRequest) => ReactNode }) {
  const [month, setMonth] = useState(() => {
    const date = rows[0] ? new Date(rows[0].target + "T00:00:00") : new Date();
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  function move(offset: number) {
    setMonth(current => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const offset = (month.getDay() + 6) % 7;
  const prefix = month.getFullYear() + "-" + String(month.getMonth() + 1).padStart(2, "0");
  return <section>
    <div className={css.calendarHeader}>
      <h3 className={style({ font: "heading-sm" })}>{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
      <ActionButton size="S" aria-label="Previous month" onPress={() => move(-1)}><ChevronLeft /></ActionButton>
      <ActionButton size="S" aria-label="Next month" onPress={() => move(1)}><ChevronRight /></ActionButton>
      <ActionButton size="S" onPress={() => { const now = new Date(); setMonth(new Date(now.getFullYear(), now.getMonth(), 1)); }}>Today</ActionButton>
    </div>
    <div className={css.calendarGrid}>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => <div className={css.calendarWeekday} key={day}>{day}</div>)}
      {Array.from({ length: offset }, (_, index) => <div className={css.calendarBlank} key={"blank-" + index} />)}
      {Array.from({ length: days }, (_, index) => {
        const day = index + 1;
        const date = prefix + "-" + String(day).padStart(2, "0");
        const matches = rows.filter(row => row.target === date);
        return <div key={date} className={css.calendarDay} data-has-requests={matches.length > 0}>
          <time dateTime={date}>{day}</time>
          {matches.map(row => <div className={css.calendarEvent} key={row.id}><span>{row.name}</span>{actions(row)}</div>)}
        </div>;
      })}
    </div>
  </section>;
}
