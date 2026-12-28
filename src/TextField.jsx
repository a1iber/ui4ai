import { FieldContent } from "./FieldContent";
import { Xmark } from "./Xmark";
import { Loader } from "./Loader";
import { Divider } from "./Divider";
import React, { useId, useLayoutEffect, useRef } from "react";
import "./TextField.css";

import { warning } from "./FieldWarning";

export function TextField({
  label, value, onValueChange, size = "L", top = false, icon,
  error, loading = false, disabled = false, actions = true, trailing, onBlur,
  divider = false, background = true, ...props
}) {
  const input = useRef(null);
  const errorId = useId();
  const mirror = useRef(null);
  const customCaret = !loading && !disabled && !props.readOnly && (!props.type || props.type === "text");

  useLayoutEffect(() => {
    if (!customCaret) return;
    const field = input.current;
    const prefix = mirror.current;
    function sync() {
      const { selectionStart, selectionEnd, scrollLeft } = field;
      prefix.hidden = selectionStart !== selectionEnd;
      prefix.textContent = field.value.slice(0, selectionStart);
      prefix.style.left = -scrollLeft + "px";
    }
    sync();
    const events = ["focus", "selectionchange", "scroll", "input"];
    events.forEach(event => field.addEventListener(event, sync));
    return () => events.forEach(event => field.removeEventListener(event, sync));
  }, [customCaret, value]);

  const clearable = value && !disabled && !props.readOnly;
  const clear = () => {
    onValueChange("");
    input.current.focus();
  };

  return (
    <div className="ui-field" onClick={event => { if (!event.target.closest("button")) input.current.focus(); }} data-size={size} data-top={top}
      data-background={background} data-disabled={disabled}>
      {icon && <span className="field-icon" aria-hidden="true">{icon}</span>}
      <FieldContent as="label" caption={top && label} error={error} errorId={errorId}>
        <span className="field-line">
          <input {...props} ref={input} aria-label={label} placeholder={top ? " " : label}
            onBlur={event => {
              event.currentTarget.scrollLeft = 0;
              onBlur?.(event);
            }}
            value={value} onChange={event => onValueChange(event.target.value)}
            disabled={disabled} readOnly={loading || props.readOnly} aria-busy={loading}
            aria-invalid={!!error} aria-describedby={error ? errorId : undefined} />
          {customCaret && <span className="field-prefix" aria-hidden="true" ref={mirror} />}
        </span>
      </FieldContent>
      {(actions || loading) && (
        <div className="field-action">
          {error ? warning : loading ? <Loader size={16} /> : clearable ? (
            <Xmark label="Очистить" onClick={clear} onMouseDown={event => event.preventDefault()} />
          ) : trailing}
        </div>
      )}
      {divider && <Divider aria-hidden="true" />}
    </div>
  );
}
