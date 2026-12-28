import React from "react";
import "./NavigationFeedback.css";

export function NavigationItem({ item, selected, onClick, children }) {
  return (
    <button type="button" className="ui-navigation-item" aria-label={item.name || item.label}
      aria-current={selected ? "page" : undefined} onClick={onClick}>
      {item.icon}
      {children}
    </button>
  );
}
