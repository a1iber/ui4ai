import React, { useEffect, useRef, useState } from "react";
import { Button } from "../src/Button";

const expr = code => ({ code });
const value = { value: expr("value"), onChange: expr("setValue") };
const field = { value: expr("value"), onValueChange: expr("setValue") };
const items = expr("items");
const gear = expr("gear");
const close = expr("close");

function example(id, a) {
  const { size, type, variant, label, title, description, color, orientation, action } = a;
  const disabled = a.state?.toLowerCase() === "disabled" || undefined;
  const loading = a.state?.toLowerCase() === "loading" || undefined;
  const icon = ["Да", "On"].includes(a.leading) ? gear : undefined;
  const status = a.avatarStatus === "Нет" ? undefined : a.avatarStatus;
  const onAction = expr("onAction");
  const controls = { size, disabled, loading };
  const button = { size, variant, icon: expr("plus"), disabled, loading };
  const show = key => a.actions === "All" || a.actions === key;
  const row = {
    size, detail: a.rowDetail === "On" ? "Detail" : undefined,
    selection: a.rowSelection && a.rowSelection !== "Off" ? expr('{ type: "' + a.rowSelection.toLowerCase() + '", defaultChecked: ' + (a.rowSelection === "Checkbox") + ' }') : undefined,
    actions: a.actions && a.actions !== "Off" ? expr('<RowActions' + (show("Icon") ? ' icon={gear}' : '') + (show("Chevron") ? ' showChevron' : '') + (show("Grabber") ? ' showGrabber' : '') + ' />') : undefined
  };
  switch (id) {
    case "Button": return { ...button, icon: a.position === "none" ? undefined : button.icon, iconPosition: a.position === "right" ? "right" : undefined };
    case "IconButton": return { ...button, label: "Добавить" };
    case "ActionChip": return { size, icon, disabled, onClick: onAction };
    case "InputChip": return { size, icon, disabled, onRemove: expr("onRemove") };
    case "FilterChip": return { size, selected: a.selected === "Да", disabled, onClick: expr("toggle") };
    case "Toggle": return { label: "Переключатель", size, defaultChecked: true, disabled };
    case "SelectionControl": return { type: a.kind.toLowerCase(), size: +size, label: "Выбрать", defaultChecked: a.selection === "Checked", indeterminate: a.selection === "Indeterminate" || undefined, disabled };
    case "Slider": return { ...value, size, showPercentage: a.percentage === "Вкл", disabled };
    case "SegmentedSlider": case "YearPicker": case "TimePicker": case "DatePicker": return value;
    case "SegmentedControl": return { label: "Разделы", size, items: expr('[1, 2, 3].map(n => ({ label: "Label " + n' + (icon ? ', icon: gear' : '') + ' }))'), ...value };
    case "TextField": case "Multiline": return { ...controls, label, ...field, top: a.placement === "Top" || undefined, icon,
      error: ["Alert","Error"].includes(a.state) ? a.message : undefined, actions: a.actions === "Off" ? false : undefined,
      resizer: a.resizer && a.resizer === "On", divider: a.divider === "On" || undefined, background: a.background === "Off" ? false : undefined };
    case "InputBar": return { size, label, ...field, onSend: expr("send"), onVoice: expr("onVoice") };
    case "SearchField": return { size, label, ...field, button: a.button, buttonLabel: a.button === "Text" ? a.buttonLabel : undefined, onSearch: expr("search"), onVoice: expr("onVoice") };
    case "Select": return { size, options: expr("options"), icon, ...value, disabled };
    case "Avatar": return { size, shape: a.shape, src: type === "Image" ? expr("image") : undefined, initials: type === "Initials" ? "АБ" : undefined, status };
    case "AvatarGroup": return { size, avatars: expr("avatars"), counter: "+5" };
    case "Badge": return { size, color, icon: a.composition === "Текст с иконкой" ? gear : undefined, showStatus: a.composition === "Текст со статусом" || undefined };
    case "Breadcrumbs": return { items, collapsed: variant === "Collapsed", onSelect: expr("onSelect") };
    case "Calendar": case "CalendarWithoutEvents": return { ...value, events: a.size ? expr("events") : undefined, compact: a.size === "Compact", onCompactChange: expr("setCompact") };
    case "ChatBubble": return { direction: a.direction, position: a.bubblePosition, message: a.chatMessage, author: a.showAuthor === "Да" ? "Author" : undefined, time: "14:32", image: a.content !== "Text" ? expr("image") : undefined, reactions: expr("[reaction]") };
    case "Divider": return { orientation };
    case "Row": return { ...row, title: "Title", subtitle: a.showSubtitle === "On" ? "Subtitle" : undefined, image: a.rowLeading === "Image" ? expr("photo") : undefined, icon: a.rowLeading === "Icon" ? gear : undefined, toggle: a.rowToggle === "On" ? expr("{ defaultChecked: true }") : undefined };
    case "User": return { ...row, name: "Name", src: expr("photo"), status };
    case "GroupContainer": return { label: a.groupType };
    case "NavigationBar": return { type, title, subtitle: a.showSubtitle === "Да" ? a.subtitle : undefined, showBack: a.showBack === "Да", showAction: a.showAction === "Да" };
    case "PageControl": case "Pagination": return { size, page: expr("page"), count: Number(a.pages || 5), onChange: expr("setPage") };
    case "Sidebar": case "TabBarWithBlur": return { type, items, ...value, onTypeChange: id === "Sidebar" ? expr("setType") : undefined };
    case "Toolbar": return { label: "Настройки", items, orientation, size };
    case "Alert": return { title, description, icon: type === "Icon" ? expr("face") : undefined, image: type === "Image" ? expr("photo") : undefined, buttonLayout: a.buttonLayout, firstText: a.buttons === "Две" ? "Label" : undefined, secondText: "Label", onFirst: close, onSecond: close };
    case "ContextMenu": return { items };
    case "Sheet": return { device: a.device, type, title: "Title", onBack: expr("back"), onDone: close };
    case "Snackbar": case "Toast": return { title: a.showTitle === "Да" ? title : undefined, description: a.showDescription === "Нет" ? undefined : description, icon, action: a.showAction === "Да" ? action : undefined, onAction, onClose: a.showClose === "Да" ? close : undefined };
    case "Tooltip": return { edge: a.edge };
    case "LinearProgress": case "CircularProgress": return { size: size ? +size : undefined, value: a.progress };
    case "Loader": return { size: +size, color };
    case "Scrim": case "Skeleton": return {};
    default: throw Error(id);
  }
}

function attribute([key, value]) {
  if (value === undefined) return "";
  if (value === true) return " " + key;
  const data = typeof value === "string" && !/["&<>\n]/.test(value)
    ? JSON.stringify(value) : "{" + (value.code ?? JSON.stringify(value)) + "}";
  return " " + key + "=" + data;
}

export function snippet(id, args) {
  const name = id === "CalendarWithoutEvents" ? "Calendar" : id;
  const start = "<" + name + Object.entries(example(id,args)).map(attribute).join("");
  if (id === "Scrim" && args.showScrim === "Off") return "showScrim && <Scrim />";
  const child = args.children;
  if (id === "GroupContainer") return start + ">\n  {" + (args.groupType === "Rows" ? "rows" : "fields") + "}\n</GroupContainer>";
  if (child === undefined) return start + " />";
  const text = /[{}<>&\n]|^\s|\s$|^$/.test(child) ? "{" + JSON.stringify(child) + "}" : child;
  return start + ">\n  " + text + "\n</" + name + ">";
}

export function Code({ id, args }) {
  const code = snippet(id, args);
  const [message, setMessage] = useState("");
  const ref = useRef(null);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 1800);
    return () => clearTimeout(timer);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setMessage("Скопировано");
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(ref.current);
      setMessage(document.execCommand("copy") ? "Скопировано" : "Выделено");
    }
  }
  return <div className="snippet">
    <h2>React</h2>
    <div>
      <pre ref={ref}>{code.split(/("[^"]*"|\b[A-Z]\w*\b|\bplus\b)/g).map((part,i) =>
        i % 2 ? <span key={i}>{part}</span> : part)}</pre>
      <Button size="XS" variant="secondary" surface="dark" onClick={copy}>{message || "Скопировать"}</Button>
    </div>
  </div>;
}
