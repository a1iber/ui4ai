import React from "react";
import { Scrim } from "./Scrim";
import { GroupContainer } from "./GroupContainer";
import { User } from "./User";
import { controls, defaults } from "./demo";
import photo from "./avatar.png";

export default {
  title: "Overlays/Scrim",
  component: Scrim,
  args: { showScrim: "On", theme: defaults.theme, surface: defaults.surface },
  argTypes: {
    showScrim: { options: ["On", "Off"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

export const Playground = {
  render: ({ showScrim, theme, surface }) => {
    const light = surface === "Surface-1";
    return (
      <div data-theme={theme} data-surface={light ? "light" : "dark"}
        style={{ position: "relative", display: "grid", placeItems: "center",
          minHeight: 240, background: light ? "var(--surface-1)" : "var(--surface-2)" }}>
        <div style={{ width: "min(312px, 100%)", isolation: "isolate" }}>
          <GroupContainer label="Пользователи">
            <User name="Name" detail="Detail" src={photo} status="Online" background={false} />
            <User name="Name" detail="Detail" initials="АБ" status="Busy" background={false} />
            <User name="Name" detail="Detail" status="Away" background={false} />
          </GroupContainer>
        </div>
        {showScrim === "On" && <Scrim />}
      </div>
    );
  }
};
