import React from "react";
import { DatePicker } from "./Pickers";
import { PickerDemo, pickerControls } from "./pickerDemo";

export default {
  title: "Date and time/Date picker",
  component: DatePicker,
  ...pickerControls
};

export const Playground = {
  render: args => <PickerDemo {...args} component={DatePicker} initial={{ day: 18, month: 12, year: 2026 }} />
};
