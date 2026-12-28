import React from "react";
import { SelectionControl } from "./SelectionControl";
import { Toggle } from "./Toggle";
import { Divider } from "./Divider";
import { chevron } from "./ChevronRight";
import "./Row.css";

const grabber = (<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M17.0898 13.3335C17.5501 13.3335 17.9229 13.7072 17.9229 14.1675C17.9224 14.6273 17.5498 15.0005 17.0898 15.0005H2.92285C2.46307 15.0003 2.09029 14.6272 2.08984 14.1675C2.08984 13.7074 2.4628 13.3337 2.92285 13.3335H17.0898ZM17.083 9.23682C17.5432 9.23682 17.9169 9.61066 17.917 10.0708C17.9168 10.5308 17.5431 10.9038 17.083 10.9038H2.91699C2.4569 10.9038 2.08324 10.5308 2.08301 10.0708C2.08312 9.61066 2.45682 9.23682 2.91699 9.23682H17.083ZM17.083 4.99951C17.5432 4.99951 17.9169 5.37336 17.917 5.8335C17.9168 6.29355 17.5431 6.66748 17.083 6.66748H2.91699C2.45689 6.66748 2.08323 6.29355 2.08301 5.8335C2.08313 5.37336 2.45683 4.99951 2.91699 4.99951H17.083Z" fill="currentColor"/>
</svg>);

export function RowActions({ icon, showChevron, showGrabber }) {
  return (
    <span className="row-actions">
      {icon && <span className="row-icon">{icon}</span>}
      {showChevron && chevron}
      {showGrabber && grabber}
    </span>
  );
}

export function Row({ size = "XL", title, subtitle, detail, leading, image, icon,
  selection, toggle, actions, divider = false, background = true }) {
  const small = size === "S";
  return (
    <div className="ui-row" data-size={size} data-background={background}>
      {selection && <SelectionControl key={selection.type} label={title} {...selection} size={small ? 20 : 24} />}
      {leading ?? (image ? <img className="row-image" src={image} alt="" /> :
        icon && <span className="row-icon" aria-hidden="true">{icon}</span>)}
      <div className="row-copy">
        <span>{title}</span>
        {subtitle && <span className="row-subtitle">{subtitle}</span>}
      </div>
      {detail && <span className="row-detail">{detail}</span>}
      {toggle && <Toggle label={title} {...toggle} size={small ? "M" : "L"} />}
      {actions}
      {divider && <Divider aria-hidden="true" />}
    </div>
  );
}
