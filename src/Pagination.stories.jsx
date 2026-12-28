import React, { useState } from "react";
import { Pagination } from "./Pagination";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Navigation/Pagination",
  component: Pagination,
  args: { size: "44", theme: defaults.theme },
  argTypes: {
    size: { options: ["44", "32"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ size, theme }) {
  const [page, setPage] = useState(1);
  return (
    <Surface theme={theme} surface="Surface-2">
      <Pagination page={page} count={5} size={size} onChange={setPage} />
    </Surface>
  );
}

export const Playground = { render: args => <Example {...args} /> };
