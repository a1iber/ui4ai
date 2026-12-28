import React from "react";
import { ContextMenu } from "./ContextMenu";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";

export default {
  title: "Overlays/Context menu",
  component: ContextMenu,
  args: { group: "Да", leading: "Да", trailing: "Да", theme: defaults.theme, surface: defaults.surface },
  argTypes: {
    group: { options: ["Да", "Нет"], control: "radio" },
    leading: { options: ["Да", "Нет"], control: "radio" },
    trailing: { options: ["Да", "Нет"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ group, leading, trailing, theme, surface }) => {
    const items = [1, 2, 3, 4].map(n => ({
      label: "Action",
      icon: leading === "Да" && gear,
      group: n === 1 && group === "Да" && "Group",
      chevron: n === 4 && trailing === "Да"
    }));
    return (
      <Surface theme={theme} surface={surface}>
        <ContextMenu items={items} />
      </Surface>
    );
  }
};
