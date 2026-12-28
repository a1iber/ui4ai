import React, { useState } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { controls, defaults, Surface } from "./demo";

const paths = {
  Collapsed: ["Главная", "Проекты", "Продукты", "Сервисы", "Дизайн", "Библиотеки", "UI4AI", "Компоненты"],
  Full: ["Главная", "Проекты", "UI4AI", "Компоненты"],
  Short: ["Главная", "Проекты"]
};

export default {
  title: "Navigation/Breadcrumbs",
  component: Breadcrumbs,
  args: { variant: "Collapsed", theme: defaults.theme },
  argTypes: {
    variant: { options: Object.keys(paths), control: "radio" },
    theme: controls.theme
  }
};

function Example({ variant, theme }) {
  const [items, setItems] = useState(paths[variant]);
  return (
    <Surface theme={theme} surface="Surface-1">
      <Breadcrumbs items={items} collapsed={variant === "Collapsed"}
        onSelect={index => setItems(items.slice(0, index + 1))} />
    </Surface>
  );
}

export const Playground = { render: args => <Example key={args.variant} {...args} /> };
