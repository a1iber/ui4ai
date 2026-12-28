import React from "react";
import { Calendar } from "./Calendar";
import { CalendarDemo } from "./calendarDemo";
import { controls, defaults } from "./demo";

export default {
  title: "Date and time/Calendar without events",
  component: Calendar,
  parameters: { previewClass: "calendar-preview" },
  args: { theme: defaults.theme },
  argTypes: { theme: controls.theme }
};

export const Playground = { render: args => <CalendarDemo {...args} /> };
