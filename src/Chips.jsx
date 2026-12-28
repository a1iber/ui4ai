import React from "react";
import "./Chips.css";

const check = <svg aria-hidden="true" viewBox="0 0 18 18" fill="currentColor">
  <path transform="translate(1.5008354187011719 3.7501144409179688)" d="M13.286 0.244801 C13.5646 -0.0611221 14.0382 -0.083263 14.3446 0.194996 C14.6509 0.47361 14.6739 0.948108 14.3954 1.25457 L6.21371 10.2546 C6.07227 10.41 5.87117 10.4989 5.66098 10.4997 C5.45094 10.5003 5.24978 10.4128 5.10727 10.2585 L0.199066 4.94011 C-0.0818506 4.63575 -0.063292 4.16051 0.241058 3.87957 C0.545342 3.59927 1.01982 3.61866 1.30063 3.92253 L5.65414 8.63836 L13.286 0.244801 Z" />
</svg>;
const cross = <svg aria-hidden="true" viewBox="0 0 18 18" fill="currentColor">
  <path transform="translate(3.000131607055664 3.000131607055664)" d="M10.7197 0.21967 C11.0126 -0.0731373 11.4874 -0.0731949 11.7802 0.21967 C12.073 0.512545 12.073 0.987356 11.7802 1.28022 L7.06049 5.99994 L11.7802 10.7197 C12.0729 11.0126 12.073 11.4874 11.7802 11.7802 C11.4874 12.073 11.0126 12.0729 10.7197 11.7802 L5.99994 7.06049 L1.28022 11.7802 C0.987363 12.0731 0.512574 12.073 0.21967 11.7802 C-0.0732235 11.4873 -0.0732235 11.0126 0.21967 10.7197 L4.9394 5.99994 L0.21967 1.28022 C-0.0732235 0.987323 -0.0732235 0.512564 0.21967 0.21967 C0.512564 -0.0732235 0.987323 -0.0732235 1.28022 0.21967 L5.99994 4.9394 L10.7197 0.21967 Z" />
</svg>;

function Chip({ size = "M", icon, children, removable, ...props }) {
  return (
    <button type="button" className="chip" data-size={size} data-removable={removable} {...props}>
      {icon && <span className="chip-icon" aria-hidden="true">{icon}</span>}
      <span className="chip-label">{children}</span>
      {removable && cross}
    </button>
  );
}

export function FilterChip({ selected, showCheck = true, ...props }) {
  return <Chip {...props} aria-pressed={selected} icon={selected && showCheck && check} />;
}

export function ActionChip(props) {
  return <Chip {...props} />;
}

export function InputChip({ children, onRemove, ...props }) {
  return <Chip {...props} removable aria-label={`Удалить ${children}`} onClick={onRemove}>{children}</Chip>;
}
