import React, { useState } from "react";
import { FilterChip, InputChip, ActionChip } from "./Chips";
import { controls, defaults, Surface } from "./demo";
import { gear } from "./Gear";

const toggle = { options: ["Да", "Нет"], control: "radio" };

export function chipStory(name, Component) {
  const filter = Component === FilterChip;
  return {
    component: Component,
    args: {
      children: Component === InputChip ? "Label" : name,
      size: "M", state: "default",
      ...(filter ? { selected: "Нет" } : { leading: Component === ActionChip ? "Да" : "Нет" }),
      theme: defaults.theme, surface: "Surface-1"
    },
    argTypes: {
      size: { options: ["M", "S", "XS"], control: "radio" },
      state: { options: ["default", "disabled"], control: "radio" },
      [filter ? "selected" : "leading"]: toggle,
      theme: controls.theme, surface: controls.surface
    }
  };
}

function Example({ Component, children, size, state, selected, leading, update }) {
  const [checked, setChecked] = useState(selected);
  const [removed, setRemoved] = useState(false);
  const props = { children, size, disabled: state === "disabled" };
  if (Component === FilterChip) {
    const active = (update ? selected : checked) === "Да";
    return <FilterChip {...props} selected={active} onClick={() => {
      const next = active ? "Нет" : "Да";
      if (update) update("selected", next);
      else setChecked(next);
    }} />;
  }
  const icon = leading === "Да" && gear;
  if (Component === ActionChip) return <ActionChip {...props} icon={icon} />;
  return removed
    ? <ActionChip size={size} onClick={() => setRemoved(false)}>Вернуть</ActionChip>
    : <InputChip {...props} icon={icon} onRemove={() => setRemoved(true)} />;
}

export function renderChip(Component) {
  return ({ theme, surface, ...args }) => (
    <Surface theme={theme} surface={surface}>
      <Example key={args.selected} Component={Component} {...args} />
    </Surface>
  );
}
