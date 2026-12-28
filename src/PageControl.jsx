import React from "react";
import "./PageControl.css";

export function PageControl({ count, page, onChange, label = "Страницы" }) {
  const current = Math.min(count, Math.max(1, page));
  function navigate(event) {
    const next = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 1, End: count }[event.key];
    if (!next) return;
    event.preventDefault();
    if (next > count || next === current) return;
    event.currentTarget.children[next - 1].focus();
    onChange(next);
  }

  return (
    <nav className="ui-pages" aria-label={label} data-count={count} onKeyDown={navigate}>
      {Array.from({ length: count }, (_, index) => {
        const number = index + 1;
        const active = number === current;
        const edge = Math.min(index, count - number);
        const size = count < 7 ? 8 : Math.min(8, (count === 7 ? 6 : 4) + edge * 2);
        const width = count === 7 ? 18 : count >= 8 && edge === 0 ? 14 : 16;
        return (
          <button key={number} type="button" aria-label={`Страница ${number} из ${count}`}
            aria-current={active ? "page" : undefined} tabIndex={active ? 0 : -1}
            style={{ width: width + (active ? 6 : 0) }}
            onClick={() => !active && onChange(number)}>
            <span style={{ width: active ? 14 : size, height: active ? 8 : size }} />
          </button>
        );
      })}
    </nav>
  );
}
