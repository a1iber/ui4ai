import React from "react";
import { Row, RowActions } from "./Row";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";
import photo from "./row-image.png";

const radio = (...options) => ({ options, control: "radio" });
const toggle = radio("On", "Off");

export default {
  title: "Content/Rows",
  component: Row,
  args: {
    size: "XL", rowSelection: "Off", rowLeading: "Image", showSubtitle: "Off",
    rowDetail: "Off", rowToggle: "Off", actions: "Chevron",
    theme: defaults.theme, surface: defaults.surface
  },
  argTypes: {
    size: radio("XL", "L", "M", "S"),
    rowSelection: radio("Checkbox", "Radio", "Off"),
    rowLeading: radio("Image", "Icon", "Off"),
    showSubtitle: toggle, rowDetail: toggle, rowToggle: toggle,
    actions: radio("All", "Icon", "Chevron", "Grabber", "Off"),
    theme: controls.theme, surface: controls.surface
  }
};

function Example({ size, rowSelection, rowLeading, rowToggle, rowDetail, showSubtitle, actions, theme, surface }) {
  const show = name => actions === "All" || actions === name;
  return (
    <Surface theme={theme} surface={surface}>
      <div className="preview-row" style={{ width: 420 }}>
        <Row size={size} title="Title" subtitle={showSubtitle === "On" && "Subtitle"}
          detail={rowDetail === "On" && "Detail"}
          image={rowLeading === "Image" && photo} icon={rowLeading === "Icon" && gear}
          selection={rowSelection !== "Off" && { type: rowSelection.toLowerCase(), defaultChecked: rowSelection === "Checkbox", label: "Выбрать строку" }}
          toggle={rowToggle === "On" && { defaultChecked: true, label: "Включить" }}
          actions={actions !== "Off" && <RowActions icon={show("Icon") && gear}
            showChevron={show("Chevron")} showGrabber={show("Grabber")} />} />
      </div>
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
