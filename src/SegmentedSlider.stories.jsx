import React, { useState } from "react";
import { SegmentedSlider } from "./Slider";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Buttons and controls/Segmented slider",
  component: SegmentedSlider,
  args: { theme: defaults.theme },
  argTypes: {
    theme: controls.theme
  }
};

function Example({ theme }) {
  const [value, setValue] = useState(1);
  return (
    <Surface theme={theme} surface="Surface-1">
      <SegmentedSlider value={value} onChange={setValue} />
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
