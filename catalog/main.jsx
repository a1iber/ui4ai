import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/roboto";
import "@fontsource/roboto-mono/latin-400.css";
import "@fontsource/roboto-mono/cyrillic-400.css";
import { Button } from "../src/Button";
import { Row } from "../src/Row";
import { SearchField } from "../src/SearchField";
import { SegmentedControl } from "../src/SegmentedControl";
import { NavigationBar } from "../src/NavigationBar";
import { Scrim } from "../src/Scrim";
import { chevron } from "../src/ChevronRight";
import { Settings } from "../src/Settings";
import { Code } from "./Code";
import "./catalog.css";

const groups = {
  "Buttons and controls": "Кнопки и выбор",
  Fields: "Поля ввода", Content: "Контент", Navigation: "Навигация",
  "Date and time": "Дата и время", Overlays: "Оверлеи", Loading: "Загрузка"
};
const modules = import.meta.glob("../src/*.stories.jsx", { eager: true });
const stories = Object.entries(modules).map(([path, { default: meta, Playground }]) => {
  const [group, name] = meta.title.split("/");
  return { id: path.split("/").pop().split(".")[0], name, group, meta, render: Playground.render };
});
const priority = { Button: 1, IconButton: 2 };
stories.sort((a, b) => (priority[a.id] ?? 3) - (priority[b.id] ?? 3));
const button = stories.find(s => s.id === "Button");
const current = () => stories.find(s => s.id === location.hash.slice(1));
const tabs = [{ label: "Параметры" }, { label: "Код" }];
const mobile = matchMedia("(max-width: 979px)");

function Catalog({ active, select, narrow }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(active?.group ?? button.group);
  useEffect(() => { if (active) setExpanded(active.group); }, [active]);
  const term = query.trim().toLowerCase();
  const matches = stories.filter(s => [s.name, s.id, groups[s.group]].some(v => v.toLowerCase().includes(term)));
  return (
    <div className="library" data-surface="light">
      <header className="panel brand">
        <strong>UI4AI</strong>
        <Button size={narrow ? "L" : "S"} variant="secondary" surface="light" disabled>GitHub</Button>
      </header>
      <nav className="panel directory" aria-label="Компоненты">
        <SearchField value={query} onValueChange={setQuery} label="Найти компонент" button="None"
          onSearch={() => matches.length && select(matches[0])} />
        <div className="tree">
          {Object.entries(groups).map(([key,title]) => {
            const rows = matches.filter(s => s.group === key);
            if (!rows.length) return null;
            const open = !!term || expanded === key;
            return <React.Fragment key={key}>
              {term ? <div className="category">{title}</div> :
                <button className="category" aria-expanded={open} onClick={() => setExpanded(open ? null : key)}>
                  {title}{chevron}
                </button>}
              {open && rows.map(s => <button key={s.id} className="entry"
                aria-current={active === s ? "page" : undefined} onClick={() => select(s)}>
                <Row title={s.name} size="S" background={active === s} />
              </button>)}
            </React.Fragment>;
          })}
          {!matches.length && <p>Компонент не найден</p>}
        </div>
      </nav>
    </div>
  );
}

function Example({ story, narrow, close, closing, onClosed }) {
  const { meta, name, id, render } = story;
  const [tab, setTab] = useState(0);
  const [args, setArgs] = useState(meta.args);
  const update = (key, value) => setArgs(old => ({ ...old, [key]: value }));
  const sync = meta.parameters?.syncControls || meta.args.selection || meta.args.selected;
  const { children, ...buttonSettings } = args;
  const dialog = useRef(null);
  useLayoutEffect(() => {
    if (!narrow) return;
    dialog.current.autofocus = true;
    dialog.current.showModal();
  }, [narrow]);
  useLayoutEffect(() => {
    if (!closing) return;
    const sheet = dialog.current;
    const animations = sheet.querySelector(".mobile-body").getAnimations();
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (sheet.isConnected && sheet.hasAttribute("data-closing")) {
        sheet.close();
        onClosed(null);
      }
    });
  }, [closing, onClosed]);
  const content = <>
    <div className="panel demo">
      {narrow ? <NavigationBar type="Large" title={name} actionVariant="secondary" onAction={close} />
        : <h1>{name}</h1>}
      <div className={'stage ' + (meta.parameters?.previewClass || '')} data-theme={args.theme}>
        {render(sync ? { ...args, update } : args)}
      </div>
    </div>
    <div className="panel inspector" data-surface="light">
      <SegmentedControl label="Раздел примера" value={tab} onChange={setTab} items={tabs} />
      {tab ? <Code id={id} args={args} /> :
        <div className="settings"><Settings meta={meta} args={id === "Button" ? buttonSettings : args} update={update} chipSize="S" /></div>}
    </div>
  </>;
  return narrow ? <dialog className="mobile" ref={dialog} data-closing={closing || undefined}
    onCancel={event => { event.preventDefault(); close(); }} aria-label={name}>
    <div className="shade" onClick={close}><Scrim /></div>
    <div className="mobile-body">{content}</div>
  </dialog> : content;
}

function App() {
  const [selected, setSelected] = useState(current);
  const [narrow, setNarrow] = useState(mobile.matches);
  const [previous, setPrevious] = useState(null);
  const closing = narrow && !selected && !!previous;
  const active = selected ?? (narrow ? previous : button);
  useLayoutEffect(() => {
    if (selected || !narrow) setPrevious(narrow ? selected : null);
  }, [selected, narrow]);
  useEffect(() => {
    const resize = () => setNarrow(mobile.matches);
    const navigate = () => setSelected(current());
    mobile.addEventListener("change", resize);
    window.addEventListener("popstate", navigate);
    return () => {
      mobile.removeEventListener("change", resize);
      window.removeEventListener("popstate", navigate);
    };
  }, []);
  useEffect(() => { document.title = 'UI4AI · ' + (active?.name ?? 'Компоненты'); }, [active]);
  function select(story) {
    if (story === selected) return;
    history.pushState({ catalog: !selected }, "", "#" + story.id);
    setSelected(story);
  }
  function close() {
    if (closing) return;
    if (history.state?.catalog) return history.back();
    history.replaceState(null, "", location.pathname + location.search);
    setSelected(undefined);
  }
  return <main className="catalog">
    <Catalog active={narrow ? undefined : active} select={select} narrow={narrow} />
    {active && <Example key={active.id} story={active} narrow={narrow} close={close} closing={closing} onClosed={setPrevious} />}
  </main>;
}
createRoot(document.getElementById("root")).render(<App />);
