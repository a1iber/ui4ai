import React from "react";
import { Avatar } from "./Avatar";
import "./AvatarGroup.css";

export function AvatarGroup({ avatars, size = 60, counter }) {
  return (
    <div className="ui-avatar-group" data-size={size} style={{ "--diameter": size + "px" }}>
      {avatars.map(({ id, name, src, initials }) => (
        <Avatar key={id} size={size} name={name} src={src} initials={initials} />
      ))}
      {counter && <span className="avatar-counter">{counter}</span>}
    </div>
  );
}
