import React from "react";
import "./Skeleton.css";

export function Skeleton({ shape = "Rounded", animate = true, fill = false, style }) {
  return (
    <span className="ui-skeleton" aria-hidden="true" data-shape={shape}
      data-animate={animate} data-fill={fill} style={style} />
  );
}
