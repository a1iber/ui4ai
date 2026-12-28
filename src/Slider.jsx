import React from "react";
import "./Slider.css";

function Range({ value, onChange, label, size, segmented, children, ...input }) {
  const style = segmented ? { "--fraction": (value - 1) / 3 } : { "--position": value + "%" };
  return (
    <div className={segmented ? "ui-slider ui-segmented" : "ui-slider"} data-size={size} style={style}>
      <span className="ui-slider-track" />
      {children}
      <input type="range" {...input} value={value}
        aria-label={label} onChange={event => onChange(event.target.valueAsNumber)} />
    </div>
  );
}

export function Slider({ value, onChange, size = "L", step = 25, showPercentage = true, disabled = false, label = "Значение" }) {
  return (
    <Range size={size} value={value} onChange={onChange} label={label}
      aria-valuetext={value + "%"} min="0" max="100" step={step} disabled={disabled}>
      {showPercentage && !disabled && (
        <span className="ui-slider-percentage" aria-hidden="true">{value}%</span>
      )}
    </Range>
  );
}

export function SegmentedSlider({ value, onChange, label = "Позиция" }) {
  return (
    <Range segmented min="1" max="4" value={value} onChange={onChange} label={label}>
      <div className="ui-stops" aria-hidden="true">
        {[1, 2, 3, 4].map(step => <span key={step} data-selected={step <= value} />)}
      </div>
    </Range>
  );
}
