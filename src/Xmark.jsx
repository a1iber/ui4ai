import React from "react";
import "./Xmark.css";

export function Xmark({ label, ...props }) {
  return (
    <button className="ui-xmark" type="button" aria-label={label} {...props}>
      <svg width="20" height="20" aria-hidden="true">
        <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}
