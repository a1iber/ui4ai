import React from "react";

export const defaults = { size: "L", variant: "primary", state: "default", theme: "light", surface: "Surface-2" };
export const controls = {
  variant: { options: ["primary", "accent", "secondary", "ghost"], control: "radio" },
  size: { options: ["L", "M", "S", "XS"], control: "radio" },
  state: { options: ["default", "disabled", "loading"], control: "radio" },
  theme: { options: ["light", "dark"], control: "radio" },
  surface: { options: ["Surface-1", "Surface-2"], control: "radio" }
};

export function Surface({ theme, surface, children }) {
  const first = surface === "Surface-1";
  return (
    <div data-theme={theme} data-surface={first ? "light" : "dark"}
      style={{ display: "grid", gridTemplateColumns: "100%", placeItems: "center", background: first ? "var(--surface-1)" : "var(--surface-2)" }}>
      {children}
    </div>
  );
}

export function stage(Component, { theme, surface, state, ...props }) {
  return (
    <Surface theme={theme} surface={surface}>
      <Component {...props} loading={state === "loading"} disabled={state === "disabled"} />
    </Surface>
  );
}
