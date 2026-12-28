import React, { useState } from "react";
import { Select } from "./Select";
import { gear } from "./Gear";
import { controls, defaults, Surface } from "./demo";

const options = [1, 2, 3].map(id => ({ id, label: "Variant " + id }));
const toggle = { options: ["On", "Off"], control: "radio" };

export default {
  title: "Fields/Select",
  component: Select,
  parameters: { syncControls: true },
  args: {
    size: "XL", state: "Placeholder", leading: "Off",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    divider: { table: { disable: true } }, background: { table: { disable: true } }, error: { table: { disable: true } },
    size: { options: ["XL", "L", "M", "S"], control: "radio" },
    state: { options: ["Placeholder", "Entered", "Disabled"], control: "radio" },
    leading: toggle,
    theme: controls.theme, surface: controls.surface
  }
};

function Example({ size, state, leading, theme, surface, update }) {
  const [value, setValue] = useState(state === "Placeholder" ? null : 1);
  return (
    <Surface theme={theme} surface={surface}>
      <div style={{ width: "min(320px, 100%)" }}>
        <Select size={size} options={options} value={update ? (state === "Placeholder" ? null : value ?? 1) : value}
          onChange={id => { setValue(id); update?.("state", "Entered"); }}
          disabled={state === "Disabled"} icon={leading === "On" && gear} />
      </div>
    </Surface>
  );
}

export const Playground = { render: args => <Example key={args.update ? undefined : args.state} {...args} /> };
