import React from "react";
import "./Divider.css";

export function Divider({ orientation = "Horizontal", ...props }) {
  return (
    <div {...props} role="separator" aria-orientation={orientation.toLowerCase()}
      className={`ui-divider ${props.className ?? ""}`} />
  );
}
