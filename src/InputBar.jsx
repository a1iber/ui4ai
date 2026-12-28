import React from "react";
import { TextField } from "./TextField";
import { IconButton } from "./IconButton";
import { VoiceButton } from "./SearchIcons";
import { chevron } from "./ChevronRight";
import "./InputBar.css";

const buttonSize = { XL: "M", L: "S", M: "XS", S: "XS" };

export function InputBar({ size = "XL", label = "Message", value, onValueChange, onSend, onVoice }) {
  function send(event) {
    event.preventDefault();
    const text = value.trim();
    if (text) onSend?.(text);
    event.currentTarget.elements.message.focus();
  }

  return (
    <form className="ui-input-bar" data-size={size} onSubmit={send}>
      <TextField name="message" size={size} label={label || "Message"} background={false}
        value={value} onValueChange={onValueChange} enterKeyHint="send"
        trailing={onVoice && <VoiceButton label="Голосовой ввод" onClick={onVoice} />} />
      <IconButton type="submit" variant="accent" size={buttonSize[size]} icon={chevron} label="Отправить" />
    </form>
  );
}
