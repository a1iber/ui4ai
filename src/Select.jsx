import React from "react";
import { usePopup } from "./usePopup";
import { caret } from "./ChevronUpDown";
import { ContextMenu } from "./ContextMenu";
import { Divider } from "./Divider";
import { warning } from "./FieldWarning";
import "./TextField.css";
import "./Select.css";

const check = (<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.4292 4.43896C16.7387 4.09877 17.2655 4.07404 17.606 4.3833C17.9464 4.69276 17.9718 5.2195 17.6626 5.56006L8.57178 15.5601C8.41462 15.7328 8.19109 15.8326 7.95752 15.8335C7.72417 15.8342 7.50062 15.7364 7.34229 15.5649L1.88818 9.65576C1.57611 9.31758 1.59691 8.79017 1.93506 8.47803C2.27313 8.16608 2.80062 8.18709 3.11279 8.5249L7.94971 13.7651L16.4292 4.43896Z" fill="currentColor"/>
</svg>);

export function Select({ options, value, onChange, placeholder = "Placeholder", size = "XL",
  disabled = false, error = false, icon, background = true, divider = false }) {
  const { open, setOpen, anchor, close, onKeyDown } = usePopup(disabled);
  const selected = options.find(option => option.id === value);

  return (
    <div className="ui-select" ref={anchor} onKeyDown={onKeyDown}>
      <button type="button" className="ui-field" data-size={size} data-background={background}
        data-disabled={disabled} disabled={disabled} aria-invalid={error}
        aria-haspopup="menu" aria-expanded={open} aria-label={selected ? placeholder + ", " + selected.label : placeholder}
        onClick={() => setOpen(!open)} onKeyDown={event => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}>
        {icon && <span className="field-icon" aria-hidden="true">{icon}</span>}
        <span className="select-value" data-empty={!selected}>{selected?.label ?? placeholder}</span>
        {error && warning}
        {caret}
      </button>
      {divider && <Divider aria-hidden="true" />}
      {open && !disabled && <ContextMenu label={placeholder} items={options.map(option => ({
        ...option,
        checked: option === selected,
        trailing: option === selected ? check : null,
        onSelect: () => { close(); onChange(option.id); }
      }))} />}
    </div>
  );
}
