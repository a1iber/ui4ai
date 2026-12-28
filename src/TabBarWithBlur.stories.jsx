import React, { useState } from "react";
import { TabBarWithBlur } from "./TabBarWithBlur";
import { gear } from "./Gear24";
import { controls, defaults } from "./demo";
import "./TabBarDemo.css";

export default {
  title: "Navigation/Tab bar with blur",
  component: TabBarWithBlur,
  args: { type: "Default", theme: defaults.theme },
  argTypes: {
    type: { options: ["Default", "Compact"], control: "radio" },
    theme: controls.theme
  }
};

const items = [1, 2, 3, 4].map(n => ({ name: `Раздел ${n}`, label: "Label", icon: gear }));

function Example({ type, theme }) {
  const [value, setValue] = useState(0);
  return (
    <div className="tab-demo" data-theme={theme}>
      <TabBarWithBlur type={type} items={items} value={value} onChange={setValue} />
    </div>
  );
}

export const Playground = { render: args => <Example {...args} /> };
