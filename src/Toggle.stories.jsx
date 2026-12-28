import React from "react";
import { Toggle } from "./Toggle";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Buttons and controls/Toggle",
  component: Toggle,
  args: { size: "L", state: "Default", theme: defaults.theme },
  argTypes: {
    size: { options: ["L", "M"], control: "radio" },
    state: { options: ["Default", "Disabled"], control: "radio" },
    theme: controls.theme,
  }
};

export const Playground = {
  render: ({ size, state, theme }) => (
    <Surface theme={theme} surface={defaults.surface}>
      <Toggle label="Переключатель" size={size} defaultChecked disabled={state === "Disabled"} />
    </Surface>
  )
};
