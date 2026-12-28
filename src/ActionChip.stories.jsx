import { ActionChip } from "./Chips";
import { chipStory, renderChip } from "./chipDemo";

export default {
  title: "Buttons and controls/Action chip",
  ...chipStory("Action", ActionChip)
};
export const Playground = { render: renderChip(ActionChip) };
