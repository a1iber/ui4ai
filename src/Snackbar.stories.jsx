import React from "react";
import { Snackbar } from "./Snackbar";
import { gear } from "./Gear24";
import { controls, defaults, Surface } from "./demo";

const toggle = { options: ["Да", "Нет"], control: "radio" };

export default {
  title: "Overlays/Snackbar",
  component: Snackbar,
  args: {
    showTitle: "Да", title: "Title", showDescription: "Да", description: "Description",
    leading: "Да", showAction: "Да", action: "Label", showClose: "Да",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    showTitle: toggle, title: { if: { arg: "showTitle", eq: "Да" } },
    showDescription: toggle, description: { if: { arg: "showDescription", eq: "Да" } },
    leading: toggle, showAction: toggle, action: { if: { arg: "showAction", eq: "Да" } },
    showClose: toggle, theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: (args) => (
    <Surface theme={args.theme} surface={args.surface}>
      <Snackbar title={args.showTitle === "Да" && args.title}
        description={args.showDescription === "Да" && args.description}
        icon={args.leading === "Да" && gear}
        action={args.showAction === "Да" && args.action}
        onClose={args.showClose === "Да" ? () => {} : undefined} />
    </Surface>
  )
};
