import React from "react";
import { Tooltip } from "./Tooltip";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Overlays/Tooltip",
  component: Tooltip,
  args: { children: "Description", edge: "Top (center)", theme: defaults.theme, surface: defaults.surface },
  argTypes: {
    edge: {
      options: ["Top (left)", "Top (center)", "Top (right)", "Bottom (left)", "Bottom (center)", "Bottom (right)", "None"],
      control: "radio"
    },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ theme, surface, ...props }) => (
    <Surface theme={theme} surface={surface}>
      <Tooltip {...props} />
    </Surface>
  )
};
