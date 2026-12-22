import { useState, type ReactNode } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import ChevronRight from "@react-spectrum/s2/icons/ChevronRight";
import Calendar from "@react-spectrum/s2/icons/Calendar";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ClientRequest } from "./requests.types";
import css from "./MyRequests.module.css";

const serviceColors: Record<string, string> = {
  Design: style({ backgroundColor: "blue-900" }),
  Video: style({ backgroundColor: "purple-900" }),
  Photo: style({ backgroundColor: "green-900" }),
};

function MobileCalendar({ rows, actions, onDetail, month, move, today }: { rows: readonly ClientRequest[]; actions: (request: ClientRequest) => ReactNode; onDetail: (request: ClientRequest) => void; month: Date; move: (offset: number) => void; today: () => void }) {
  const [selectedDate, setSelectedDate] = useState(() => rows[0]?.target ?? "");
  const prefix = `${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}`;
  const selected = selectedDate.startsWith(prefix) ? selectedDate : (rows.find(row => row.target.startsWith(prefix))?.target ?? `${prefix}-01`);
  const matches = rows.filter(row => row.target === selected);
  const offset = (month.getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const selectedLabel = new Date(`${selected}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", timeZone: "UTC" });
  return <div className={css.mobileCalendar}>
    <div className={`${css.mobileCalendarPanel} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
      <div className={css.mobileCalendarHeader}>
        <h3 className={style({ font: "heading-sm" })}>{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
        <ActionButton size="S" onPress={() => { const now = new Date(); setSelectedDate(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`); today(); }}>Today</ActionButton>
        <ActionButton size="S" isQuiet aria-label="Previous month" onPress={() => move(-1)}><ChevronLeft /></ActionButton>
        <ActionButton size="S" isQuiet aria-label="Next month" onPress={() => move(1)}><ChevronRight /></ActionButton>
      </div>
      <div className={css.mobileCalendarGrid}>
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span className={`${css.mobileCalendarWeekday} ${index === 6 ? style({ color: "red-900" }) : ""}`} key={index} aria-hidden="true">{day}</span>)}
        {Array.from({ length: offset }, (_, index) => <span key={`blank-${index}`} />)}
        {Array.from({ length: days }, (_, index) => {
          const date = `${prefix}-${String(index + 1).padStart(2, "0")}`;
          const types = [...new Set(rows.filter(row => row.target === date).map(row => row.type))];
          const isSunday = (offset + index) % 7 === 6;
          return <button type="button" key={date} className={`${css.mobileCalendarDay} ${selected === date ? style({ color: "blue-900" }) : isSunday ? style({ color: "red-900" }) : style({ color: "neutral" })}`} aria-label={new Date(`${date}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })} aria-pressed={selected === date} onClick={() => setSelectedDate(date)}>
            <span>{index + 1}</span><span className={css.mobileCalendarDots} aria-hidden="true">{types.map(type => <span key={type} className={`${css.mobileCalendarDot} ${serviceColors[type] ?? serviceColors.Design}`} />)}</span>
          </button>;
        })}
      </div>
      <div className={css.mobileCalendarLegend}>{Object.entries(serviceColors).map(([type, color]) => <span key={type}><span className={`${css.mobileCalendarDot} ${color}`} />{type}</span>)}</div>
    </div>
    <div className={css.mobileCalendarResultsHeader}><h3 className={style({ font: "heading-sm" })}>{selectedLabel}</h3><span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{matches.length} {matches.length === 1 ? "request" : "requests"}</span></div>
    <div className={css.mobileCalendarResults}>
      {matches.map(row => <article key={row.id} className={`${css.mobileCalendarCard} ${style({ backgroundColor: "base", borderRadius: "default" })}`}>
        <div className={css.mobileBoardCardHeader}><span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{row.type} · Target Date</span>{actions(row)}</div>
        <span className={style({ font: "ui", fontWeight: "medium" })}>{row.name}</span>
        <span className={style({ font: "ui-xs", color: "neutral-subdued" })}>{row.workflowStatus}</span>
        {row.needsAttention && <span className={style({ font: "ui-xs", color: "orange-1000" })}>Need Attention</span>}
        <div className={css.mobileCalendarCardFooter}><span className={css.mobileBoardDate}><Calendar aria-hidden="true" /><time dateTime={row.target}>{new Date(`${row.target}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time></span><ActionButton size="S" isQuiet aria-label={`View details for ${row.name}`} onPress={() => onDetail(row)}><ChevronRight /></ActionButton></div>
      </article>)}
      {!matches.length && <p className={style({ font: "body-sm", color: "neutral-subdued" })} role="status">Tidak ada target pada tanggal ini.</p>}
    </div>
  </div>;
}

export default function CalendarView({ rows, actions, onDetail }: { rows: readonly ClientRequest[]; actions: (request: ClientRequest) => ReactNode; onDetail: (request: ClientRequest) => void }) {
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
  const hasEvents = rows.some(row => row.target.startsWith(prefix));
  function today() { const now = new Date(); setMonth(new Date(now.getFullYear(), now.getMonth(), 1)); }
  return <section aria-label="Request calendar">
    <MobileCalendar rows={rows} actions={actions} onDetail={onDetail} month={month} move={move} today={today} />
    <div className={css.desktopCalendar}>
    <div className={css.calendarHeader}>
      <h3 className={style({ font: "heading-sm" })}>{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
      <ActionButton size="S" aria-label="Previous month" onPress={() => move(-1)}><ChevronLeft /></ActionButton>
      <ActionButton size="S" aria-label="Next month" onPress={() => move(1)}><ChevronRight /></ActionButton>
      <ActionButton size="S" onPress={today}>Today</ActionButton>
    </div>
    <div className={css.calendarGrid}>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => <div className={css.calendarWeekday} key={day}>{day}</div>)}
      {Array.from({ length: offset }, (_, index) => <div className={css.calendarBlank} key={"blank-" + index} />)}
      {Array.from({ length: days }, (_, index) => {
        const day = index + 1;
        const date = prefix + "-" + String(day).padStart(2, "0");
        const matches = rows.filter(row => row.target === date);
        return <div key={date} className={css.calendarDay} data-has-requests={matches.length > 0}>
          <time className={css.calendarDate} dateTime={date}><span className={css.calendarDayNumber}>{day}</span><span className={css.calendarDateFull}>{new Date(month.getFullYear(), month.getMonth(), day).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span></time>
          {matches.map(row => <div className={css.calendarEvent} key={row.id}><span>{row.name}</span>{actions(row)}</div>)}
        </div>;
      })}
    </div>
    {!hasEvents && <p className={`${css.calendarEmpty} ${style({ font: "body-sm", color: "neutral-subdued" })}`} role="status">Tidak ada target pada bulan ini.</p>}
    </div>
  </section>;
}
