import React from "react";
import { YearPicker } from "./Pickers";
import { PickerDemo, pickerControls } from "./pickerDemo";

export default {
  title: "Date and time/Year picker",
  component: YearPicker,
  ...pickerControls
};

export const Playground = {
  render: args => <PickerDemo {...args} component={YearPicker} initial={{ month: 12, year: 2026 }} />
};
