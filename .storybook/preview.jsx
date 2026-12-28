import React from "react";
import { useArgs } from "storybook/preview-api";
import "@fontsource-variable/roboto";
import { Preview } from "../src/preview";
import "./storybook.css";

export default {
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    options: { storySort: { method: "alphabetical", order: [
      "Buttons and controls", "Fields", "Content", "Navigation", "Date and time", "Overlays", "Loading"
    ] } }
  },
  decorators: [
    (Story, context) => {
      const [args, updateArgs] = useArgs();
      return <Preview meta={context} args={args}
        update={(key, value) => updateArgs({ [key]: value })}
        render={props => <Story args={props} />} />;
    }
  ]
};
