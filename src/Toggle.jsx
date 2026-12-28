import React from "react";
import "./Toggle.css";

export function Toggle({ label, size = "L", ...props }) {
  return (
    <input {...props} type="checkbox" role="switch" aria-label={label}
      className="ui-toggle" data-size={size} />
  );
}
