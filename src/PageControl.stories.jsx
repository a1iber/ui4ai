import React, { useState } from "react";
import { PageControl } from "./PageControl";
import { controls, defaults, Surface } from "./demo";

export default {
  title: "Navigation/Page control",
  component: PageControl,
  args: { pages: "5", theme: defaults.theme },
  argTypes: {
    pages: { options: ["1", "2", "3", "4", "5"], control: "radio" },
    theme: controls.theme
  }
};

function Example({ count }) {
  const [page, setPage] = useState(1);
  return <PageControl count={count} page={page} onChange={setPage} />;
}

export const Playground = {
  render: ({ pages, theme }) => (
    <Surface theme={theme} surface={defaults.surface}>
      <Example key={pages} count={Number(pages)} />
    </Surface>
  )
};
