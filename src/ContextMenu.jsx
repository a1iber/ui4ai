import React from "react";
import { Divider } from "./Divider";
import "./ContextMenu.css";

import { chevron } from "./ChevronRight";

function navigate(event) {
  const buttons = [...event.currentTarget.querySelectorAll("button")];
  const index = buttons.indexOf(event.target);
  const count = buttons.length;
  const next = {
    ArrowDown: (index + 1) % count, ArrowUp: (index + count - 1) % count,
    Home: 0, End: count - 1
  }[event.key];
  if (next !== undefined) {
    event.preventDefault();
    buttons[next].focus();
  }
}

export function ContextMenu({ items, label = "Действия", onClose }) {
  return (
    <div className="ui-context-menu ui-popover-surface" role="menu" aria-label={label}
      onKeyDown={event => event.key === "Escape" ? onClose?.() : navigate(event)}>
      {items.map((item, index) => (
        <React.Fragment key={item.id ?? index}>
          {item.group && <div className="ui-menu-group">{item.group}</div>}
          <button type="button" role={item.checked == null ? "menuitem" : "menuitemradio"}
            aria-checked={item.checked} onClick={item.onSelect}>
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            <span className="ui-menu-label">{item.label}</span>
            {item.trailing ?? (item.chevron && chevron)}
          </button>
          {item.divider && <Divider />}
        </React.Fragment>
      ))}
    </div>
  );
}
