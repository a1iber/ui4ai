import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { gear } from "./Gear24";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Navigation/Sidebar",
  component: Sidebar,
  parameters: { syncControls: true },
  args: { type: "Default", theme: defaults.theme },
  argTypes: {
    type: { options: ["Default", "Compact"], control: "radio" },
    theme: controls.theme
  }
};

const items = ["Совещания", "База знаний", "Поиск", "Профиль"].map(label => ({ label, icon: gear }));

function Example({ type, theme, update }) {
  const [value, setValue] = useState(0);
  const [localType, setType] = useState(type);
  return (
    <Surface theme={theme} surface="Surface-2">
      <div style={{ width: 200 }}>
        <Sidebar items={items} value={value} onChange={setValue} type={update ? type : localType}
          onTypeChange={next => update ? update("type", next) : setType(next)} />
      </div>
    </Surface>
  );
}

export const Playground = { render: args => <Example key={args.update ? "preview" : args.type} {...args} /> };
