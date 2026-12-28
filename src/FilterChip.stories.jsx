import { FilterChip } from "./Chips";
import { chipStory, renderChip } from "./chipDemo";

export default {
  title: "Buttons and controls/Filter chip",
  ...chipStory("Filter", FilterChip)
};
export const Playground = { render: renderChip(FilterChip) };
