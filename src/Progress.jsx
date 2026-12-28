import React from "react";
import "./Progress.css";

function progressProps(value, label) {
  return {
    role: "progressbar",
    "aria-label": label,
    "aria-valuenow": Math.min(100, Math.max(0, value))
  };
}

export function LinearProgress({ value = 0, label = "Прогресс" }) {
  const props = progressProps(value, label);
  return (
    <div {...props} className="ui-linear-progress">
      <span style={{ width: props["aria-valuenow"] + "%" }} />
    </div>
  );
}

export function CircularProgress({ value = 0, size = 16, label = "Прогресс" }) {
  const props = progressProps(value, label);
  const percent = props["aria-valuenow"];
  const stroke = { 16: 3, 20: 3.5, 24: 4 }[size];
  const center = size / 2;
  const circle = { cx: center, cy: center, r: (size - stroke) / 2 };
  return (
    <svg {...props} width={size} height={size} fill="none" strokeWidth={stroke}>
      <circle {...circle} stroke="var(--surface-2)" />
      {percent > 0 && (
        <circle {...circle} stroke="var(--controls-selected)" strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`} pathLength="100"
          strokeDasharray={percent === 100 ? undefined : `${percent} 100`} />
      )}
    </svg>
  );
}
