import { IconButton } from "./IconButton";
import { plus } from "./Plus";
import { defaults, controls, stage } from "./demo";

export default {
  title: "Buttons and controls/Icon button",
  component: IconButton,
  args: defaults,
  argTypes: controls,
  parameters: { controls: { exclude: ["icon", "label"] } }
};

export const Playground = {
  render: args => stage(IconButton, { ...args, icon: plus, label: "Добавить" })
};
