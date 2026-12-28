import React from "react";
import { Toolbar } from "./Toolbar";
import { controls, Surface } from "./demo";

import { gear } from "./Gear24";

export default {
  title: "Navigation/Toolbar",
  component: Toolbar,
  args: { orientation: "Horizontal", size: "L", theme: "light", surface: "Surface-2" },
  argTypes: {
    orientation: { options: ["Horizontal", "Vertical"], control: "radio" },
    size: { options: ["L", "M", "S"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ orientation, size, theme, surface }) => {
    const items = Array.from({ length: 3 }, (_, index) => ({
      id: index, icon: gear, label: `Настройка ${index + 1}`,
    }));
    return (
      <Surface theme={theme} surface={surface}>
        <Toolbar label="Настройки" items={items} orientation={orientation} size={size} />
      </Surface>
    );
  }
};
