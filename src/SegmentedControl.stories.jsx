import React, { useState } from "react";
import { SegmentedControl } from "./SegmentedControl";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";

export default {
  title: "Buttons and controls/Segmented control",
  component: SegmentedControl,
  args: { size: "L", leading: "Нет", theme: defaults.theme },
  argTypes: {
    size: { options: ["L", "M", "S"], control: "radio" },
    leading: { options: ["Нет", "Да"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ size, leading, theme }) {
  const [value, setValue] = useState(0);
  const items = [1, 2, 3].map(n => ({ label: `Label ${n}`, icon: leading === "Да" && gear }));
  return (
    <Surface theme={theme} surface="Surface-1">
      <div style={{ width: "min(344px, 100%)" }}>
        <SegmentedControl label="Разделы" items={items} size={size} value={value} onChange={setValue} />
      </div>
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
