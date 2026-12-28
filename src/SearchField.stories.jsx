import React, { useState } from "react";
import { SearchField } from "./SearchField";
import { controls, Surface } from "./demo";

export default {
  title: "Fields/Search field",
  component: SearchField,
  args: {
    size: "L", button: "Text", label: "Search", buttonLabel: "Найти",
    theme: "light", surface: "Surface-1"
  },
  argTypes: {
    size: { options: ["L", "M", "S"], control: "radio" },
    button: { options: ["Text", "Icon", "None"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

function Example(props) {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  return (
    <div style={{ width: "min(360px, 100%)", position: "relative" }}>
      <SearchField {...props} value={query}
        onValueChange={text => { setQuery(text); setNotice(""); }}
        onSearch={text => setNotice(text ? `Запрос «${text}»` : "Введите запрос")}
        onVoice={event => event.currentTarget.form.querySelector("input").focus()} />
      <output style={{ position: "absolute", top: "100%", marginTop: 16, width: "100%",
        textAlign: "center", fontSize: 15, overflowWrap: "anywhere", left: 0 }}>{notice}</output>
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
