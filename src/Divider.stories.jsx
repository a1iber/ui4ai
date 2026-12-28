import React from "react";
import { Divider } from "./Divider";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Content/Divider",
  component: Divider,
  args: { orientation: "Horizontal", theme: defaults.theme },
  argTypes: {
    orientation: { options: ["Horizontal", "Vertical"], control: "radio" },
    theme: controls.theme
  }
};

export const Playground = {
  render: ({ orientation, theme }) => (
    <Surface theme={theme} surface={defaults.surface}>
      <div style={{ display: "grid", placeItems: "center", width: 100, height: 100 }}>
        <Divider orientation={orientation} />
      </div>
    </Surface>
  )
};
