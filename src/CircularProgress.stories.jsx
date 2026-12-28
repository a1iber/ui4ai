import React from "react";
import { CircularProgress } from "./Progress";
import { controls, defaults, Surface } from "./demo";
import { progress } from "./progressDemo";

export default {
  title: "Loading/Circular progress",
  component: CircularProgress,
  args: { size: "16", progress: 50, theme: defaults.theme },
  argTypes: {
    size: { options: ["16", "20", "24"], control: "radio" },
    progress, theme: controls.theme
  }
};

export const Playground = {
  render: ({ theme, size, progress }) => (
    <Surface theme={theme} surface="Surface-1">
      <CircularProgress size={Number(size)} value={progress} />
    </Surface>
  )
};
