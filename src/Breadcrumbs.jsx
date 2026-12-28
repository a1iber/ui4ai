import React from "react";
import { usePopup } from "./usePopup";
import { PagePicker } from "./PagePicker";
import "./Breadcrumbs.css";

function More({ items, onSelect }) {
  const { open, setOpen, anchor, onKeyDown } = usePopup();
  return (
    <div className="page-anchor" ref={anchor} onKeyDown={onKeyDown}>
      <button className="crumb-more" type="button" aria-label="Выбрать страницу"
        aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)} />
      {open && <PagePicker initial={Math.ceil(items.length / 2)} count={items.length}
        format={index => items[index - 1]} onPick={index => {
          setOpen(false);
          onSelect(index);
        }} />}
    </div>
  );
}

export function Breadcrumbs({ items, collapsed = false, onSelect }) {
  const last = items.length - 1;
  const levels = collapsed && last >= 3 ? [0, null, last - 1, last] : items.map((_, i) => i);
  return (
    <nav className="ui-breadcrumbs" aria-label="Хлебные крошки">
      {levels.map(index => (
        <React.Fragment key={index ?? "more"}>
          {index !== 0 && <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path fill="currentColor" d="M4.51562 1.87622C4.76843 1.60867 5.19037 1.59615 5.45801 1.84888L11.458 7.51587C11.5911 7.64178 11.667 7.81703 11.667 8.00024C11.6669 8.18348 11.5912 8.35875 11.458 8.48462L5.45801 14.1516C5.19045 14.4043 4.76846 14.3916 4.51562 14.1243C4.26325 13.8567 4.2749 13.4356 4.54199 13.1829L10.0303 8.00024L4.54199 2.81763C4.2749 2.56485 4.26326 2.14375 4.51562 1.87622Z"/>
          </svg>}
          {index === null ? <More items={items.slice(1, -2)} onSelect={onSelect} />
            : index === last ? <span aria-current="page">{items[index]}</span>
            : <button type="button" onClick={() => onSelect(index)}>{items[index]}</button>}
        </React.Fragment>
      ))}
    </nav>
  );
}
