import { Xmark } from "./Xmark";
import React from "react";
import { Button } from "./Button";
import "./Snackbar.css";

export function Snackbar({ title, description, icon, action, onAction, onClose }) {
  return (
    <div className="ui-snackbar" data-theme="dark" data-surface="light">
      {icon && <span className="snackbar-icon" aria-hidden="true">{icon}</span>}
      <div className="snackbar-text" role="status">
        {title && <span>{title}</span>}
        {description && <span className="snackbar-description">{description}</span>}
      </div>
      {action && <Button size="XS" variant="secondary" onClick={onAction}>{action}</Button>}
      {onClose && <Xmark label="Закрыть" onClick={onClose} />}
    </div>
  );
}
