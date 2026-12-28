import React from "react";
import { Loader } from "./Loader";
import "./Button.css";

export function Button({
  children, variant = "primary", size = "M", surface, icon,
  loaderSize = size === "XS" ? 16 : 20, iconPosition = "left", loading = false, disabled = false, type = "button", ...props
}) {
  const glyph = icon && <span aria-hidden="true" className="ui-icon">{icon}</span>;

  return (
    <button {...props} type={type} className={`ui-button ${props.className ?? ""}`}
      data-size={size} data-variant={variant} data-surface={surface}
      disabled={disabled || loading} aria-busy={loading}>
      {iconPosition === "left" && glyph}
      {children != null && <span className="ui-label">{children}</span>}
      {iconPosition === "right" && glyph}
      {loading && <Loader size={loaderSize} label=""
        color={variant === "primary" || variant === "accent" ? "White" : "Accent"} />}
    </button>
  );
}
