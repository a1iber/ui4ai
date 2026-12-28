import React from "react";
import { Popover } from "./Popover";

export function Tooltip({ children, edge, id }) {
  return (
    <Popover role="tooltip" id={id} edge={edge}>
      <span className="ui-tooltip">{children}</span>
    </Popover>
  );
}
