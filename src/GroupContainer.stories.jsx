import React, { useState } from "react";
import { GroupContainer } from "./GroupContainer";
import { TextField } from "./TextField";
import { gear } from "./Gear";
import { controls, defaults, Surface } from "./demo";
import { Row } from "./Row";

export default {
  title: "Content/Group container",
  component: GroupContainer,
  args: { groupType: "Rows", theme: defaults.theme, surface: defaults.surface },
  argTypes: {
    groupType: { options: ["Rows", "Text fields"], control: "radio" },
    theme: controls.theme, surface: controls.surface
  }
};

function Field({ number }) {
  const [value, setValue] = useState("");
  return (
    <TextField size="XL" label="Placeholder" icon={gear} background={false}
      name={`field-${number}`} value={value} onValueChange={setValue} />
  );
}

export const Playground = {
  render: ({ groupType, theme, surface }) => (
    <Surface theme={theme} surface={surface}>
      <div style={{ width: "min(312px, 100%)" }}>
        <GroupContainer label={groupType}>
          {[1, 2, 3, 4, 5].map(number => groupType === "Rows"
            ? <Row key={number} title="Title" background={false}
                toggle={{ label: `Title ${number}`, defaultChecked: true }} />
            : <Field key={number} number={number} />
          )}
        </GroupContainer>
      </div>
    </Surface>
  )
};
