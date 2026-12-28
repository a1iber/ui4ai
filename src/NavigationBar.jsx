import React from "react";
import { IconButton } from "./IconButton";
import "./NavigationBar.css";

import { chevronLeft } from "./ChevronLeft";

const check = (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path transform="translate(2.0006825923919678 4.999797821044922)" d="M17.7148 0.327083 C18.0862 -0.0811253 18.7184 -0.111411 19.1269 0.2597 C19.5354 0.631171 19.5656 1.26416 19.1943 1.67279 L8.2851 13.6728 C8.09652 13.8801 7.82901 13.9988 7.54877 13.9999 C7.26863 14.0009 7.00058 13.8844 6.81049 13.6786 L0.265567 6.58685 C-0.108985 6.18103 -0.0845602 5.54835 0.321231 5.17376 C0.726918 4.79941 1.35971 4.82502 1.73432 5.2304 L7.539 11.5185 L17.7148 0.327083 Z" />
  </svg>
);

export function NavigationBar({
  type = "Default", title, subtitle, showBack = true, showAction = true, actionVariant = "accent", onBack, onAction
}) {
  const large = type === "Large";
  return (
    <header className="ui-navigation-bar" data-type={type}>
      {!large && showBack && (
        <IconButton size="M" variant="secondary" label="Назад" icon={chevronLeft} onClick={onBack} />
      )}
      <div className="ui-navigation-heading">
        <span>{title}</span>
        {!large && subtitle && <span className="ui-navigation-subtitle">{subtitle}</span>}
      </div>
      {showAction && (
        <IconButton size="M" variant={actionVariant} label="Готово" icon={check} onClick={onAction} />
      )}
    </header>
  );
}
