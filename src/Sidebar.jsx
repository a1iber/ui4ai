import { NavigationItem } from "./NavigationItem";
import React from "react";
import { IconButton } from "./IconButton";
import { chevronLeft } from "./ChevronLeft";
import "./Sidebar.css";

export function Sidebar({ items, value, onChange, type = "Default", onTypeChange, title = "Меню" }) {
  const compact = type === "Compact";
  return (
    <nav className="ui-sidebar" aria-label={title} data-type={type} data-surface="light">
      {items.map((item, index) => (
        <NavigationItem key={index} item={item} selected={value === index} onClick={() => onChange(index)}>
          <span aria-hidden="true">{item.label}</span>
        </NavigationItem>
      ))}
      <IconButton size="S" variant="secondary" icon={chevronLeft}
        label={compact ? "Развернуть меню" : "Свернуть меню"} aria-expanded={!compact}
        onClick={() => onTypeChange(compact ? "Default" : "Compact")} />
    </nav>
  );
}
