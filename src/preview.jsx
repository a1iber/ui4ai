import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Settings } from "./Settings";
import "./preview.css";

function Standalone({ meta, render }) {
  const [args, setArgs] = useState(meta.args);
  const update = (key, value) => setArgs(old => ({ ...old, [key]: value }));

  return <Preview meta={meta} args={args} update={update} render={render} />;
}

export function Preview({ meta, args, update, render }) {
  return (
    <main data-theme={args.theme}>
      <section>
        <article className={meta.parameters?.previewClass}>
          <h1>{meta.title.split("/").pop()}</h1>
          <div className="stage">{render(meta.parameters?.syncControls || meta.args.selection || meta.args.selected ? { ...args, update } : args)}</div>
        </article>
        <aside>
          <Settings meta={meta} args={args} update={update} />
        </aside>
      </section>
    </main>
  );
}

export function mount(meta, story) {
  createRoot(document.getElementById("root")).render(<Standalone meta={meta} render={story.render} />);
}
