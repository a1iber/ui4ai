import React from "react";
import { StatusDot } from "./StatusDot";
import "./Avatar.css";

const person = (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 13.085C14.6704 13.085 16.8764 13.8348 18.4404 14.9395C19.9707 16.0204 20.9999 17.5378 21 19.085C21 19.9323 20.7347 20.6795 20.1895 21.2803C19.6661 21.8568 18.9496 22.2269 18.166 22.4756C16.6225 22.9653 14.4788 23.085 12 23.085C9.49148 23.085 7.35285 22.8895 5.81055 22.3594C5.03377 22.0924 4.33481 21.7161 3.82227 21.1709C3.28715 20.6015 3.00006 19.8928 3 19.085C3 17.5378 4.02843 16.0204 5.55859 14.9395C7.12258 13.8347 9.32936 13.085 12 13.085ZM12 2C14.4853 2 16.5 4.01472 16.5 6.5C16.5 8.98528 14.4853 11 12 11C9.51472 11 7.5 8.98528 7.5 6.5C7.5 4.01472 9.51472 2 12 2Z" fill="currentColor"/>
</svg>

);

const statuses = { Online: "В сети", Busy: "Занят", Away: "Отошёл", Focus: "Фокусирование" };

export function AvatarStatus({ color = "Online", size = "Default" }) {
  return <span className="ui-avatar-status" role="img" aria-label={statuses[color]}
    data-color={color} data-size={size}><StatusDot color={color} /></span>;
}

export function Avatar({ size = 60, shape = "Circle", src, initials, name, status }) {
  return (
    <span className="ui-avatar" data-size={size} data-shape={shape} style={{ width: +size, height: +size }}>
      <span className="avatar-face" role="img" aria-label={name || initials || "Аватар"}>
        {src ? <img src={src} alt="" /> : initials ? <span>{initials}</span> : person}
      </span>
      {status && <AvatarStatus color={status} size={size <= 40 ? "Compact" : "Default"} />}
    </span>
  );
}
