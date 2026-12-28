import React from "react";
import { LinearProgress } from "./Progress";
import { controls, defaults, Surface } from "./demo";
import { progress } from "./progressDemo";

export default {
  title: "Loading/Linear progress",
  component: LinearProgress,
  args: { progress: 50, theme: defaults.theme },
  argTypes: { progress, theme: controls.theme }
};

export const Playground = {
  render: ({ theme, progress }) => (
    <Surface theme={theme} surface="Surface-1">
      <div style={{ width: "min(240px, 100%)" }}>
        <LinearProgress value={progress} />
      </div>
    </Surface>
  )
};
