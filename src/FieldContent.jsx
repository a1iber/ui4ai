import React from "react";

export function FieldContent({ as: Tag = "div", caption, error, errorId, children }) {
  return (
    <Tag className="field-content">
      {caption && <span className="field-caption">{caption}</span>}
      {children}
      {error && <span className="field-error" id={errorId} role="alert">{error}</span>}
    </Tag>
  );
}
