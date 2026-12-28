import React from "react";
import { AvatarGroup } from "./AvatarGroup";
import { Surface, controls, defaults } from "./demo";
import image from "./avatar.png";

const avatars = [1, 2, 3].map(id => ({ id, src: image }));

export default {
  title: "Content/Avatar group",
  component: AvatarGroup,
  args: { size: "60", theme: defaults.theme },
  argTypes: {
    size: { options: ["60", "48", "44", "40", "32"], control: "radio" },
    theme: controls.theme
  }
};

export const Playground = {
  render: ({ size, theme }) => (
    <Surface theme={theme} surface="Surface-1">
      <AvatarGroup avatars={avatars} size={size} counter="+5" />
    </Surface>
  )
};
