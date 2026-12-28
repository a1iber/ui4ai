import React, { useId } from "react";
import { Button } from "./Button";
import "./Alert.css";

export function Alert({ title, description, image, icon, buttonLayout = "Horizontal",
  firstText, secondText, onFirst, onSecond }) {
  const id = useId();
  return (
    <div className="ui-alert" role="alertdialog" data-surface="light"
      aria-labelledby={title ? id : undefined} aria-label={title ? undefined : description || "Уведомление"}
      aria-describedby={description && title ? id + "-description" : undefined}>
      {image ? <img className="alert-image" src={image} alt="" /> :
        icon && <img className="alert-icon" src={icon} width="64" height="64" alt="" />}
      {(title || description) && (
        <div className="alert-content">
          {title && <div id={id} className="alert-title">{title}</div>}
          {description && <div id={id + "-description"} className="alert-description">{description}</div>}
        </div>
      )}
      {(firstText || secondText) && (
        <div className="alert-buttons" data-layout={buttonLayout}>
          {firstText && <Button size="L" variant="secondary" onClick={onFirst}>{firstText}</Button>}
          {secondText && <Button size="L" variant="primary" onClick={onSecond}>{secondText}</Button>}
        </div>
      )}
    </div>
  );
}
