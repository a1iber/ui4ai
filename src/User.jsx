import React from "react";
import { Row } from "./Row";
import { Avatar } from "./Avatar";

export function User({ name, detail, size = "XL", src, initials, status, selection,
  actions, divider, background }) {
  return (
    <Row size={size} title={name} subtitle={detail} selection={selection}
      actions={actions} divider={divider} background={background}
      leading={<Avatar size={size === "S" ? 40 : 48} name={name}
        src={src} initials={initials} status={status} />} />
  );
}
