import React, { useState } from "react";
import { Slider } from "./Slider";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Buttons and controls/Slider",
  component: Slider,
  args: { size: "L", state: "default", percentage: "Вкл", theme: defaults.theme },
  argTypes: {
    size: { options: ["L", "M"], control: "radio" },
    state: { options: ["default", "disabled"], control: "radio" },
    percentage: { options: ["Вкл", "Выкл"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ theme, size, state, percentage }) {
  const [value, setValue] = useState(50);
  return (
    <Surface theme={theme} surface="Surface-1">
      <Slider value={value} onChange={setValue} size={size}
        showPercentage={percentage === "Вкл"} disabled={state === "disabled"} />
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
