import React from "react";
import { Avatar } from "./Avatar";
import { Surface, controls, defaults } from "./demo";
import image from "./avatar.png";

const radio = (...options) => ({ options, control: "radio" });

export default {
  title: "Content/Avatar",
  component: Avatar,
  args: { size: "60", type: "Image", shape: "Circle", avatarStatus: "Online", theme: defaults.theme },
  argTypes: {
    size: radio("60", "48", "44", "40", "32"),
    type: radio("Image", "Initials", "Icon"),
    shape: radio("Circle", "Rounded"),
    avatarStatus: radio("Online", "Busy", "Away", "Focus", "Нет"),
    theme: controls.theme
  }
};

export const Playground = {
  render: ({ size, type, shape, avatarStatus, theme }) => (
    <Surface theme={theme} surface="Surface-1">
      <Avatar size={size} shape={shape} src={type === "Image" ? image : undefined}
        initials={type === "Initials" ? "АБ" : undefined}
        status={avatarStatus === "Нет" ? null : avatarStatus} />
    </Surface>
  )
};
