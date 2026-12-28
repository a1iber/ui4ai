import { Divider } from "./Divider";
import React from "react";
import "./GroupContainer.css";

export function GroupContainer({ children, label }) {
  return (
    <div className="ui-group" role="group" aria-label={label}>
      {React.Children.toArray(children).map((child, index) => (
        <React.Fragment key={child.key ?? index}>
          {index > 0 && <Divider aria-hidden="true" />}
          {child}
        </React.Fragment>
      ))}
    </div>
  );
}
