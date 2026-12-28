import React, { useState } from "react";
import { InputBar } from "./InputBar";
import { controls, Surface } from "./demo";

export default {
  title: "Fields/Input bar",
  component: InputBar,
  args: { size: "XL", label: "Message", theme: "light", surface: "Surface-2" },
  argTypes: {
    size: { options: ["XL", "L", "M", "S"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

function Example(props) {
  const [value, setValue] = useState("");
  return (
    <div style={{ width: "min(318px, 100%)" }}>
      <InputBar {...props} value={value} onValueChange={setValue}
        onSend={() => setValue("")}
        onVoice={event => event.currentTarget.form.elements.message.focus()} />
    </div>
  );
}

export const Playground = {
  render: ({ theme, surface, ...args }) => (
    <Surface theme={theme} surface={surface}>
      <Example {...args} />
    </Surface>
  )
};
