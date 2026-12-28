import { Button } from "./Button";
import { plus } from "./Plus";
import { defaults, controls, stage } from "./demo";

export default {
  title: "Buttons and controls/Button",
  component: Button,
  args: { ...defaults, children: "Настройки", position: "left" },
  argTypes: { ...controls, position: { options: ["none", "left", "right"], control: "radio" } }
};

export const Playground = {
  render: ({ position, ...args }) => stage(Button, {
    ...args, icon: position !== "none" && plus, iconPosition: position
  })
};
