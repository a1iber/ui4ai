import React from "react";
import { TimePicker } from "./Pickers";
import { PickerDemo, pickerControls } from "./pickerDemo";

export default {
  title: "Date and time/Time picker",
  component: TimePicker,
  ...pickerControls
};

export const Playground = {
  render: args => <PickerDemo {...args} component={TimePicker} initial={{ hour: 10, minute: 30 }} />
};
