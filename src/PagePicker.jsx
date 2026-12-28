import React, { useState } from "react";
import { PickerFrame, Wheel } from "./Pickers";
import "./PagePicker.css";

export function PagePicker({ initial, count, format, onPick }) {
  const [value, setValue] = useState(initial);
  return (
    <PickerFrame className="page-picker" role="dialog" aria-label="Выбор страницы">
      <Wheel label="Страница" min={1} max={count} value={value}
        format={format} loop={false} onChange={setValue} onPick={onPick} />
    </PickerFrame>
  );
}
