import React from "react";
import { Button } from "./Button";
import "./Toast.css";

export function Toast({ description, icon, action, onAction }) {
  return (
    <div className="ui-toast" data-theme="dark" data-surface="light">
      <span className="toast-icon" aria-hidden="true">{icon}</span>
      <span className="toast-description" role="status">{description}</span>
      {action && <Button size="XS" variant="secondary" onClick={onAction}>{action}</Button>}
    </div>
  );
}
