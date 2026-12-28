import React, { useState } from "react";
import { Multiline } from "./Multiline";
import { controls, defaults, Surface } from "./demo";

const toggle = { options: ["On", "Off"], control: "radio" };

export default {
  title: "Fields/Multiline text field",
  component: Multiline,
  args: {
    size: "L", placement: "Default", label: "Комментарий", message: "Проверьте текст",
    state: "Placeholder", resizer: "On", divider: "Off", background: "On",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    size: { options: ["XL", "L", "M", "S"], control: "radio" },
    placement: { options: ["Default", "Top"], control: "radio" },
    state: { options: ["Placeholder", "Focused", "Typing", "Entered", "Disabled", "Alert"], control: "radio" },
    resizer: toggle, divider: toggle, background: toggle,
    theme: controls.theme, surface: controls.surface
  }
};

function Example({ state, placement, resizer, background, divider, message, label, size }) {
  const empty = state === "Placeholder" || state === "Focused";
  const [value, setValue] = useState(empty ? "" : "Добавить комментарий\nк задаче");
  return (
    <div style={{ width: "min(320px, 100%)" }}>
      <Multiline label={label} size={size} top={placement === "Top"}
        value={value} onValueChange={setValue} resizer={resizer === "On"}
        autoFocus={state === "Focused" || state === "Typing"}
        disabled={state === "Disabled"} error={state === "Alert" ? message : ""}
        divider={divider === "On"} background={background === "On"} />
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
