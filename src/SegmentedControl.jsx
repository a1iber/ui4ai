import React, { useId } from "react";
import "./SegmentedControl.css";

export function SegmentedControl({ items, value, onChange, size = "L", label }) {
  const name = useId();
  return (
    <div className="ui-segments" data-size={size} role="radiogroup" aria-label={label}
      style={{ "--count": items.length, "--selected": value }}>
      {items.map((item, index) => (
        <label key={index}>
          <input type="radio" name={name} checked={value === index} onChange={() => onChange(index)} />
          {item.icon && <span aria-hidden="true">{item.icon}</span>}
          <span>{item.label}</span>
        </label>
      ))}
    </div>
  );
}
