import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({ base: "light", brandTitle: "UI4AI", colorSecondary: "#7b30e3" }),
  showPanel: false
});
