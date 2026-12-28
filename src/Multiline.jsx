import { FieldContent } from "./FieldContent";
import { Divider } from "./Divider";
import React, { useId, useLayoutEffect, useRef, useState } from "react";
import "./TextField.css";
import "./Multiline.css";

const arcs = {
  37: "M34.0303 25.4145C32.5701 28.6942 30.1091 31.4274 27 33.2224",
  41: "M37.8574 28.228C36.2254 31.8935 33.4748 34.9483 30 36.9545",
  48: "M44.5548 33.1516C42.6221 37.4923 39.3649 41.1098 35.25 43.4856"
};

function ResizeHandle({ field, disabled, size }) {
  const drag = useRef(null);
  const resize = height => {
    const node = field.current;
    node.toggleAttribute("data-manual", height > 0);
    node.style.minHeight = height > 0 ? `clamp(var(--field-height), ${height}px, var(--resize-limit, ${height}px))` : "";
  };

  return (
    <button className="resize-handle" type="button" disabled={disabled}
      aria-label="Изменить высоту" title="Потяните или используйте стрелки. Двойной щелчок — автовысота"
      onPointerDown={e => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = field.current.offsetHeight - e.clientY;
      }}
      onPointerMove={e => {
        if (drag.current !== null) resize(e.clientY + drag.current);
      }}
      onLostPointerCapture={() => { drag.current = null; }}
      onDoubleClick={() => resize(0)}
      onKeyDown={e => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          resize(field.current.offsetHeight + (e.key === "ArrowDown" ? 22 : -22));
        }
      }}
      onClick={e => { if (e.detail === 0) resize(0); }}>
      <svg width={size} height={size} aria-hidden="true">
        <path d={arcs[size]} fill="none" stroke="var(--field-resizer)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export function Multiline({
  value, onValueChange, label, size = "L", top = false,
  error, disabled = false, resizer = true, divider = false, background = true, ...props
}) {
  const field = useRef(null);
  const input = useRef(null);
  const errorId = useId();
  const [arc, setArc] = useState(48);
  const [caret, setCaret] = useState(null);
  useLayoutEffect(() => {
    if (!resizer) {
      field.current.style.removeProperty("min-height");
      field.current.removeAttribute("data-manual");
      return;
    }
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.contentRect.height;
      setArc(height <= 40 ? 37 : height <= 44 ? 41 : 48);
    });
    observer.observe(field.current);
    return () => observer.disconnect();
  }, [resizer]);
  const sync = ({ currentTarget: el }) =>
    setCaret(el.selectionStart === el.selectionEnd ? el.selectionStart : null);

  return (
    <div ref={field} className="ui-field multiline" data-size={size} data-top={top}
      data-disabled={disabled} data-background={background}
      onClick={e => { if (!e.target.closest("button")) input.current.focus(); }}>
      <FieldContent caption={top && label} error={error} errorId={errorId}>
        <div className="multiline-editor">
          <textarea {...props} ref={input} rows={1} aria-label={label}
            placeholder={top ? " " : label} value={value} disabled={disabled}
            onChange={e => { onValueChange(e.target.value); sync(e); }}
            onFocus={sync} onSelect={sync} onBlur={() => setCaret(null)}
            aria-invalid={!!error} aria-describedby={error ? errorId : undefined} />
          <div className="multiline-measure" aria-hidden="true">
            {caret === null ? value : <>{value.slice(0, caret)}<i />{value.slice(caret)}</>}
            {"\u200b"}
          </div>
        </div>
      </FieldContent>
      {resizer && <ResizeHandle size={arc} field={field} disabled={disabled} />}
      {divider && <Divider aria-hidden="true" />}
    </div>
  );
}
