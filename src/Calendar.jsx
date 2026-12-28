import React, { useState } from "react";
import { usePopup } from "./usePopup";
import { caret } from "./ChevronUpDown";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { chevronLeft } from "./ChevronLeft";
import { YearPicker } from "./Pickers";
import "./Calendar.css";

const weekdays = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];
const dateLabel = new Intl.DateTimeFormat("ru", { dateStyle: "long" });
const monthLabel = new Intl.DateTimeFormat("ru", { month: "long" });

function MonthControl({ month, year, onChange }) {
  const [draft, setDraft] = useState(null);
  const { open, setOpen, anchor, close, onKeyDown } = usePopup();

  return (
    <div ref={anchor} onKeyDown={onKeyDown}>
      <button className="calendar-month" type="button" aria-expanded={open}
        aria-label={monthLabel.format(new Date(year, month - 1)) + " " + year}
        onClick={() => { setDraft({ month, year }); setOpen(!open); }}>
        <span>{monthLabel.format(new Date(year, month - 1))}</span>
        {caret}
      </button>
      {open && (
        <YearPicker value={draft} onChange={setDraft}>
          <Button size="S" variant="secondary" surface="light" onClick={() => {
            onChange(draft);
            close();
          }}>Выбрать</Button>
        </YearPicker>
      )}
    </div>
  );
}

export function Calendar({ value, onChange, today = new Date(), events, compact, onCompactChange }) {
  const { month, year, day } = value;
  const first = new Date(year, month - 1, 1);
  const offset = (first.getDay() + 6) % 7;
  const length = new Date(year, month, 0).getDate();
  const weeks = Math.ceil((offset + length) / 7);
  const selectedWeek = Math.floor((day - 1 + offset) / 7);
  const collapsed = events && compact;

  function changeMonth(next) {
    const last = new Date(next.year, next.month, 0).getDate();
    onChange({ ...next, day: Math.min(day, last) });
  }
  function shift(delta) {
    const date = new Date(year, month - 1 + delta);
    changeMonth({ year: date.getFullYear(), month: date.getMonth() + 1 });
  }
  return (
    <div className="ui-calendar" data-surface="light" data-events={!!events}>
      <div className="calendar-header">
        {events ? <>
          <span>{monthLabel.format(first)}</span>
          <IconButton size="S" variant="secondary" icon={chevronLeft}
            className={compact ? "cal-down" : "cal-up"} aria-expanded={!compact}
            label={compact ? "Показать месяц" : "Показать неделю"}
            onClick={() => onCompactChange(!compact)} />
        </> : <>
          <IconButton size="S" variant="secondary" label="Предыдущий месяц" icon={chevronLeft}
            disabled={month === 1 && year === 2021} onClick={() => shift(-1)} />
          <MonthControl month={month} year={year} onChange={changeMonth} />
          <IconButton size="S" variant="secondary" className="cal-next" label="Следующий месяц"
            icon={chevronLeft} disabled={month === 12 && year === 2032} onClick={() => shift(1)} />
        </>}
      </div>
      <div className="calendar-weekdays">
        {weekdays.map(name => <span key={name}>{name}</span>)}
      </div>
      <div className="calendar-days" style={events ? {
        height: (collapsed ? 1 : weeks) * 63 - 3
      } : undefined}>
        <div className="calendar-grid" style={collapsed ? {
          transform: `translateY(-${selectedWeek * 63}px)`
        } : undefined}>
          {Array.from({ length: weeks * 7 }, (_, index) => {
            const number = index - offset + 1;
            if (number < 1 || number > length) return <span key={index} />;
            const date = new Date(year, month - 1, number);
            const isToday = date.toDateString() === today.toDateString();
            const count = events?.[number];
            return (
              <button type="button" key={index} aria-pressed={number === day}
                inert={!!collapsed && Math.floor(index / 7) !== selectedWeek}
                aria-current={isToday ? "date" : undefined}
                aria-label={dateLabel.format(date) + (count ? ", событий " + count : "")}
                onClick={() => onChange({ ...value, day: number })}>
                <span className="day-number">{number}</span>
                {count > 0 && <span className="event-count">{count}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
