import React, { useId, useState } from "react";
import { SelectionControl } from "./SelectionControl";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Buttons and controls/Selection controls",
  component: SelectionControl,
  args: { kind: "Checkbox", size: "24", selection: "Unchecked", state: "Default",
    theme: defaults.theme },
  argTypes: {
    kind: { options: ["Checkbox", "Radio"], control: "radio" },
    size: { options: ["24", "20"], control: "radio" },
    selection: { options: ["Unchecked", "Checked", "Indeterminate"], control: "radio" },
    state: { options: ["Default", "Disabled"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ kind, size, state, selection, update }) {
  const name = useId();
  const [local, setLocal] = useState(selection);
  const shared = { size, disabled: state === "Disabled" };
  if (kind === "Radio") {
    return (
      <div role="radiogroup" aria-label="Выбор варианта" style={{ display: "flex", gap: 16 }}>
        {[1, 2].map(n => <SelectionControl key={n} {...shared} type="radio"
          name={name} label={`Вариант ${n}`} defaultChecked={n === 1} />)}
      </div>
    );
  }
  const value = update ? selection : local;
  return <SelectionControl {...shared} label="Выбрать" checked={value === "Checked"}
    indeterminate={value === "Indeterminate"} onChange={event => {
      const next = event.target.checked ? "Checked" : "Unchecked";
      if (update) update("selection", next);
      else setLocal(next);
    }} />;
}

export const Playground = {
  render: ({ theme, ...args }) => (
    <Surface theme={theme} surface={defaults.surface}>
      <Example key={args.update ? args.kind : args.selection} {...args} />
    </Surface>
  )
};
