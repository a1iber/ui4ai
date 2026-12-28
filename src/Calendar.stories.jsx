import React from "react";
import { Calendar } from "./Calendar";
import { CalendarDemo } from "./calendarDemo";
import { controls, defaults } from "./demo";

export default {
  title: "Date and time/Calendar",
  component: Calendar,
  parameters: { previewClass: "calendar-preview", syncControls: true },
  args: { size: "Month", theme: defaults.theme },
  argTypes: { size: { options: ["Month", "Compact"], control: "radio" }, theme: controls.theme }
};

export const Playground = { render: args => <CalendarDemo {...args} /> };
