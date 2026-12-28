import { InputChip } from "./Chips";
import { chipStory, renderChip } from "./chipDemo";

export default {
  title: "Buttons and controls/Input chip",
  ...chipStory("Input", InputChip)
};
export const Playground = { render: renderChip(InputChip) };
