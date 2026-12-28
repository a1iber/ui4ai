import { NavigationItem } from "./NavigationItem";
import React from "react";
import "./TabBarWithBlur.css";

export function TabBar({ items, value, onChange, type = "Default", label = "Разделы" }) {
  return (
    <nav className="ui-tab-bar" data-type={type} aria-label={label}>
      {items.map((item, index) => (
        <NavigationItem key={index} item={item} selected={value === index} onClick={() => onChange(index)}>
          {type === "Default" && value === index && <span>{item.label}</span>}
        </NavigationItem>
      ))}
    </nav>
  );
}

export function TabBarWithBlur(props) {
  return (
    <div className="ui-tab-backdrop">
      {[1, 2, 3, 4].map(step => (
        <div key={step} aria-hidden="true" className="ui-tab-blur"
          style={{ "--radius": step * 5 + "px", "--start": (step - 1) * 25 + "%" }} />
      ))}
      <TabBar {...props} />
    </div>
  );
}
