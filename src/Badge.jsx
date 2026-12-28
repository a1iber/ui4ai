import React from "react";
import { StatusDot } from "./StatusDot";
import "./Badge.css";

const statusByColor = { Neutral: "Online", Success: "Online", Accent: "Focus", Warning: "Away", Error: "Busy" };

export function Badge({ children, size = "M", color = "Neutral", icon, showStatus }) {
  return (
    <span className="ui-badge" data-size={size} data-color={color}>
      {showStatus ? (
        <StatusDot color={statusByColor[color]} />
      ) : icon && (
        <span className="ui-badge-icon" aria-hidden="true">{icon}</span>
      )}
      <span className="ui-badge-label">{children}</span>
    </span>
  );
}
