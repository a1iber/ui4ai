import React from "react";
import { Loader } from "./Loader";
import { controls, defaults } from "./demo";

export default {
  title: "Loading/Loader",
  component: Loader,
  args: { size: "16", color: "Accent", theme: defaults.theme },
  argTypes: {
    size: { options: ["16", "20", "24", "32"], control: "radio" },
    color: { options: ["Accent", "Primary", "White"], control: "radio" },
    theme: controls.theme
  }
};

export const Playground = {
  render: ({ size, color, theme }) => (
    <div data-theme={theme} style={{ display: "grid", placeItems: "center",
      background: color === "White" ? "var(--buttons-accent-bg)" : "var(--surface-2)" }}>
      <Loader size={Number(size)} color={color} />
    </div>
  )
};
