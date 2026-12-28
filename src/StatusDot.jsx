import React from "react";
import "./StatusDot.css";

export function StatusDot({ color }) {
  return <span className="ui-status-dot" data-status={color} aria-hidden="true" />;
}
