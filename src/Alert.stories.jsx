import React from "react";
import { Alert } from "./Alert";
import { controls, defaults, Surface } from "./demo";
import face from "./AlertFace.svg";
import photo from "./AlertImage.png";

export default {
  title: "Overlays/Alert",
  component: Alert,
  args: {
    type: "Default", title: "Title", description: "Description", buttons: "Две",
    buttonLayout: "Horizontal", theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    type: { options: ["Default", "Icon", "Image"], control: "radio" },
    buttons: { options: ["Одна", "Две"], control: "radio" },
    buttonLayout: { options: ["Horizontal", "Vertical"], control: "radio", if: { arg: "buttons", eq: "Две" } },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: args => (
    <Surface theme={args.theme} surface={args.surface}>
      <Alert title={args.title}
        description={args.description}
        icon={args.type === "Icon" && face} image={args.type === "Image" && photo}
        buttonLayout={args.buttonLayout}
        firstText={args.buttons === "Две" && "Label"}
        secondText="Label" />
    </Surface>
  )
};
