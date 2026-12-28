import { Divider } from "./Divider";
import React, { useState } from "react";
import { IconButton } from "./IconButton";
import "./Toolbar.css";

export function Toolbar({ items, label, size = "L", orientation = "Horizontal" }) {
  const [active, setActive] = useState(0);
  const vertical = orientation === "Vertical";
  const current = Math.min(active, items.length - 1);

  function navigate(event) {
    const next = vertical ? "ArrowDown" : "ArrowRight";
    const prev = vertical ? "ArrowUp" : "ArrowLeft";
    const index = {
      [next]: (current + 1) % items.length,
      [prev]: (current + items.length - 1) % items.length,
      Home: 0, End: items.length - 1
    }[event.key];
    if (index === undefined) return;
    event.preventDefault();
    event.currentTarget.querySelectorAll("button")[index].focus();
  }

  return (
    <div role="toolbar" aria-label={label} aria-orientation={orientation.toLowerCase()}
      className="ui-toolbar" onKeyDown={navigate}>
      {items.map(({ id, label, icon, onClick, divider }, index) => (
        <React.Fragment key={id}>
          <IconButton size={size} variant="ghost" label={label} icon={icon}
            tabIndex={index === current ? 0 : -1} onFocus={() => setActive(index)} onClick={onClick} />
          {divider && index < items.length - 1 && <Divider orientation={vertical ? "Horizontal" : "Vertical"} aria-hidden="true" />}
        </React.Fragment>
      ))}
    </div>
  );
}
