import React from "react";
import { NavigationBar } from "./NavigationBar";
import "./Sheet.css";

export function Sheet({ device = "Mobile", type = "Default", title, children, onBack, onDone }) {
  return (
    <div className="ui-sheet" data-device={device} data-type={type} data-surface="light">
      <div className="sheet-panel" role="dialog" aria-label={title}>
        <NavigationBar title={title} onBack={onBack} onAction={onDone} />
        {children}
      </div>
    </div>
  );
}
