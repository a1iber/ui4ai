import React from "react";
import { Badge } from "./Badge";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";

export default {
  title: "Content/Badge",
  component: Badge,
  args: {
    children: "Badge", size: "M", color: "Neutral", composition: "Только текст",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    size: { options: ["M", "S", "XS", "XXS"], control: "radio" },
    color: { options: ["Neutral", "Accent", "Success", "Warning", "Error"], control: "radio" },
    composition: { options: ["Только текст", "Текст с иконкой", "Текст со статусом"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ theme, surface, children, size, color, composition }) => (
    <Surface theme={theme} surface={surface}>
      <Badge size={size} color={color} icon={composition === "Текст с иконкой" && gear}
        showStatus={composition === "Текст со статусом"}>
        {children}
      </Badge>
    </Surface>
  )
};
