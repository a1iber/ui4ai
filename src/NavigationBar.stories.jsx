import React from "react";
import { NavigationBar } from "./NavigationBar";
import { controls, defaults, Surface } from "./demo";

const toggle = { options: ["Да", "Нет"], control: "radio" };
const compact = { arg: "type", eq: "Default" };

export default {
  title: "Navigation/Navigation bar",
  component: NavigationBar,
  args: {
    type: "Default", title: "Title", showSubtitle: "Да", subtitle: "Subtitle",
    showBack: "Да", showAction: "Да", theme: defaults.theme, surface: "Surface-1"
  },
  argTypes: {
    type: { options: ["Default", "Large"], control: "radio" },
    showSubtitle: { ...toggle, if: compact },
    subtitle: { if: compact },
    showBack: { ...toggle, if: compact },
    showAction: toggle,
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ theme, surface, showSubtitle, subtitle, showBack, showAction, ...args }) => (
    <Surface theme={theme} surface={surface}>
      <div style={{ width: "min(360px, 100%)" }}>
        <NavigationBar {...args} subtitle={showSubtitle === "Да" ? subtitle : undefined}
          showBack={showBack === "Да"} showAction={showAction === "Да"} />
      </div>
    </Surface>
  )
};
