import React from "react";
import { Skeleton } from "./Skeleton";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Loading/Skeleton",
  component: Skeleton,
  parameters: { controls: { include: ["theme", "surface"] } },
  args: { theme: defaults.theme, surface: defaults.surface },
  argTypes: {
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ theme, surface }) => (
    <Surface theme={theme} surface={surface}>
      <Skeleton />
    </Surface>
  )
};
