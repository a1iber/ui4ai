import React, { useState } from "react";
import { TextField } from "./TextField";
import { gear } from "./Gear";
import { controls, defaults, Surface } from "./demo";

const toggle = { options: ["On", "Off"], control: "radio" };

export default {
  title: "Fields/Text field",
  component: TextField,
  args: {
    size: "L", placement: "Default", label: "Имя", message: "Проверьте имя",
    state: "Placeholder", leading: "Off", actions: "On", divider: "Off",
    background: "On", theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    size: { options: ["XL", "L", "M", "S"], control: "radio" },
    placement: { options: ["Default", "Top"], control: "radio" },
    state: { options: ["Placeholder", "Focused", "Typing", "Entered", "Loading", "Disabled", "Error"], control: "radio" },
    leading: toggle, actions: toggle, divider: toggle, background: toggle,
    theme: controls.theme, surface: controls.surface
  }
};

function Example({ state, placement, leading, actions, background, divider, message, label, size }) {
  const empty = state === "Placeholder" || state === "Focused";
  const [value, setValue] = useState(empty ? "" : "Александр");
  return (
    <div style={{ width: "min(320px, 100%)" }}>
      <TextField label={label} size={size} top={placement === "Top"}
        value={value} onValueChange={setValue} icon={leading === "On" && gear}
        autoFocus={state === "Focused" || state === "Typing"}
        disabled={state === "Disabled"} loading={state === "Loading"}
        error={state === "Error" ? message : ""}
        actions={actions === "On"} divider={divider === "On"} background={background === "On"} />
    </div>
  );
}

export const Playground = {
  render: ({ theme, surface, ...args }) => (
    <Surface theme={theme} surface={surface}>
      <Example key={args.state} {...args} />
    </Surface>
  )
};
