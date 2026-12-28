import React, { useState } from "react";
import { Scrim } from "./Scrim";
import { Sheet } from "./Sheet";
import { controls, defaults } from "./demo";
import "./SheetDemo.css";

export default {
  title: "Overlays/Sheet",
  component: Sheet,
  parameters: { syncControls: true },
  args: { device: "Mobile", type: "Default", theme: defaults.theme },
  argTypes: {
    device: { options: ["Mobile", "Desktop"], control: "radio" },
    type: { options: ["Default", "Stacked"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ device, type, theme, update }) {
  const [localType, setType] = useState(type);
  const mode = update ? type : localType;

  function back() {
    if (update) update("type", "Default");
    else setType("Default");
  }

  return (
    <div className="sheet-demo" data-theme={theme}>
      <Scrim />
      <Sheet device={device} type={mode} title="Title" onBack={mode === "Stacked" ? back : undefined} />
    </div>
  );
}

export const Playground = { render: args => <Example key={args.update ? "preview" : args.type} {...args} /> };
