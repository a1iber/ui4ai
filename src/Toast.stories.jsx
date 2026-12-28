import React from "react";
import { Toast } from "./Toast";
import { gear } from "./Gear24";
import { controls, defaults, Surface } from "./demo";

const toggle = { options: ["Да", "Нет"], control: "radio" };

export default {
  title: "Overlays/Toast",
  component: Toast,
  args: {
    description: "Description", leading: "Да", showAction: "Да", action: "Label",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    leading: toggle, showAction: toggle, action: { if: { arg: "showAction", eq: "Да" } },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ description, leading, showAction, action, theme, surface }) => (
    <Surface theme={theme} surface={surface}>
      <Toast description={description} icon={leading === "Да" && gear}
        action={showAction === "Да" && action} />
    </Surface>
  )
};
