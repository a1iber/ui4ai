import React, { useState } from "react";
import { Surface, controls, defaults } from "./demo";

export const pickerControls = {
  args: { theme: defaults.theme, surface: defaults.surface },
  argTypes: { theme: controls.theme, surface: controls.surface }
};

export function PickerDemo({ component: Component, initial, theme, surface }) {
  const [value, setValue] = useState(initial);
  return (
    <Surface theme={theme} surface={surface}>
      <Component value={value} onChange={setValue} />
    </Surface>
  );
}
