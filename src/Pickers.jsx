import React, { useEffect, useRef } from "react";
import "./Pickers.css";

const months = ["января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const twoDigits = n => String(n).padStart(2, "0");
const wrap = (i, count) => ((i % count) + count) % count;

export function Wheel({ label, value, onChange, onPick, min = 0, max, step = 1, format = String, loop = true }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const scroll = useRef(0);
  const count = (max - min) / step + 1;
  const index = (value - min) / step;
  function select(i, commit = false) {
    const next = loop ? wrap(i, count) : Math.max(0, Math.min(i, count - 1));
    if (commit && onPick) onPick(min + next * step);
    else if (next !== index) onChange(min + next * step);
  }

  useEffect(() => {
    const node = ref.current;
    function wheel(event) {
      if (!event.deltaY || event.ctrlKey) return;
      event.preventDefault();
      const delta = event.deltaMode ? Math.sign(event.deltaY) * 36 : event.deltaY;
      const total = scroll.current + delta;
      scroll.current = Math.abs(total) < 36 ? total : 0;
      if (Math.abs(total) >= 36) select(index + Math.sign(total));
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => node.removeEventListener("wheel", wheel);
  });

  function pointerDown(event) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { y: event.clientY, index, moved: false };
  }
  function pointerMove(event) {
    const start = drag.current;
    if (!start) return;
    const steps = Math.round((start.y - event.clientY) / 36);
    if (steps) start.moved = true;
    if (start.moved) select(start.index + steps);
  }
  function pointerUp(event) {
    if (drag.current && !drag.current.moved) {
      const y = event.clientY - ref.current.getBoundingClientRect().top;
      select(index + Math.floor(y / 36) - 2, true);
    }
    drag.current = null;
  }

  return (
    <div className="picker-wheel" ref={ref} tabIndex={0} role="spinbutton"
      aria-label={label} aria-valuemin={min} aria-valuemax={max}
      aria-valuenow={value} aria-valuetext={format(value)}
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp}
      onPointerCancel={() => { drag.current = null; }}
      onKeyDown={event => {
        if (onPick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onPick(value);
          return;
        }
        const target = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: count - 1 }[event.key];
        if (target === undefined) return;
        event.preventDefault();
        select(target);
      }}>
      {Array.from({ length: count }, (_, i) => {
        const half = Math.floor(count / 2);
        const offset = loop ? wrap(i - index + half, count) - half : i - index;
        if (Math.abs(offset) > 4) return null;
        return (
          <span key={i} aria-hidden="true" data-distance={Math.abs(offset)}
            style={{ "--offset": offset }}>
            {format(min + i * step)}
          </span>
        );
      })}
    </div>
  );
}

export function PickerFrame({ children, className, ...props }) {
  return (
    <div className={`ui-popover-surface ui-picker ${className}`} {...props}>
      <div className="picker-highlight" />
      {children}
    </div>
  );
}

export function TimePicker({ value, onChange }) {
  return (
    <PickerFrame className="picker-time">
      <Wheel label="Часы" value={value.hour} max={23} format={twoDigits}
        onChange={hour => onChange({ ...value, hour })} />
      <span className="picker-colon" aria-hidden="true">:</span>
      <Wheel label="Минуты" value={value.minute} max={55} step={5} format={twoDigits}
        onChange={minute => onChange({ ...value, minute })} />
    </PickerFrame>
  );
}

function CalendarPicker({ value, onChange, showDay, children }) {
  function update(part) {
    const next = { ...value, ...part };
    if (showDay) next.day = Math.min(next.day, new Date(next.year, next.month, 0).getDate());
    onChange(next);
  }
  return (
    <PickerFrame className={showDay ? "picker-date" : "picker-year"}>
      {showDay && <Wheel label="День" min={1} max={new Date(value.year, value.month, 0).getDate()}
        value={value.day} onChange={day => update({ day })} />}
      <Wheel label="Месяц" min={1} max={12} value={value.month} format={n => months[n - 1]}
        onChange={month => update({ month })} />
      <Wheel label="Год" min={2021} max={2032} loop={false} value={value.year}
        onChange={year => update({ year })} />
      {children}
    </PickerFrame>
  );
}

export const DatePicker = props => <CalendarPicker {...props} showDay />;
export const YearPicker = props => <CalendarPicker {...props} />;
