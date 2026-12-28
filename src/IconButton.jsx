import React from "react";
import { Button } from "./Button";

export function IconButton({ label, icon, className = "", ...props }) {
  return (
    <Button {...props} className={`ui-icon-button ${className}`}
      loaderSize={20} aria-label={label} icon={icon} />
  );
}
