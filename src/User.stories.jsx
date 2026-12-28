import React from "react";
import { User } from "./User";
import { RowActions } from "./Row";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";
import photo from "./avatar.png";

const radio = (...options) => ({ options, control: "radio" });

export default {
  title: "Content/User",
  component: User,
  args: {
    size: "XL", rowSelection: "Off", rowDetail: "Off", avatarStatus: "Online",
    actions: "Chevron", theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    size: radio("XL", "S"),
    rowSelection: radio("Checkbox", "Radio", "Off"),
    rowDetail: radio("On", "Off"),
    avatarStatus: radio("Online", "Busy", "Away", "Focus", "Нет"),
    actions: radio("All", "Icon", "Chevron", "Grabber", "Off"),
    theme: controls.theme, surface: controls.surface
  }
};

function Example({ size, rowSelection, rowDetail, avatarStatus, actions, theme, surface }) {
  const show = name => actions === "All" || actions === name;
  return (
    <Surface theme={theme} surface={surface}>
      <div style={{ width: "min(420px, 100%)" }}>
        <User size={size} name="Name" detail={rowDetail === "On" && "Detail"} src={photo}
          status={avatarStatus === "Нет" ? null : avatarStatus}
          selection={rowSelection !== "Off" && {
            type: rowSelection.toLowerCase(), defaultChecked: rowSelection === "Checkbox"
          }}
          actions={actions !== "Off" && <RowActions icon={show("Icon") && gear}
            showChevron={show("Chevron")} showGrabber={show("Grabber")} />} />
      </div>
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
