import React, { useEffect, useState } from "react";
import { Calendar } from "./Calendar";
import { Surface } from "./demo";

const events = { 5: 1, 6: 2, 7: 3, 8: 1, 9: 1, 13: 3, 14: 2, 17: 2, 18: 3, 20: 1, 26: 2, 29: 1 };

export function CalendarDemo({ theme, size, update }) {
  const [value, setValue] = useState({ year: 2025, month: 9, day: 18 });
  const [compact, setCompact] = useState(size === "Compact");
  useEffect(() => setCompact(size === "Compact"), [size]);
  return (
    <Surface theme={theme} surface="Surface-2">
      <Calendar value={value} today={new Date(2025, 8, 17)} onChange={setValue}
        events={size && events} compact={update ? size === "Compact" : compact}
        onCompactChange={next => update ? update("size", next ? "Compact" : "Month") : setCompact(next)} />
    </Surface>
  );
}
