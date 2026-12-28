import React from "react";
import { TextField } from "./TextField";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { search, VoiceButton } from "./SearchIcons";
import "./SearchField.css";

export function SearchField({
  value, onValueChange, onSearch, onVoice, size = "L", button = "Text",
  label = "Search", buttonLabel = "Найти"
}) {
  const submit = event => {
    event.preventDefault();
    onSearch?.(value.trim());
  };
  const action = { size, type: "submit", variant: "accent" };
  return (
    <form className="ui-search" role="search" onSubmit={submit}>
      <TextField size={size} label={label || "Поиск"} value={value}
        onValueChange={onValueChange} role="searchbox" enterKeyHint="search"
        icon={button !== "Icon" && search} trailing={onVoice && <VoiceButton label="Голосовой поиск" onClick={onVoice} />} />
      {button === "Text" && <Button {...action}>{buttonLabel || "Найти"}</Button>}
      {button === "Icon" && <IconButton {...action} icon={search} label="Найти" />}
    </form>
  );
}
