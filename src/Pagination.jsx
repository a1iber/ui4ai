import React from "react";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { chevronLeft } from "./ChevronLeft";
import { usePopup } from "./usePopup";
import { PagePicker } from "./PagePicker";
import "./Pagination.css";

export function Pagination({ page, count, size = "44", onChange }) {
  const { open, setOpen, close, anchor, onKeyDown } = usePopup();
  const small = Number(size) === 32;
  const buttonSize = small ? "XS" : "M";
  const pages = count <= 4 ? Array.from({ length: count }, (_, i) => i + 1)
    : page <= 2 ? [1, 2, null, count] : [1, null, Math.min(page, count - 1), count];

  return (
    <nav className="ui-pagination" data-size={size} data-surface="light" aria-label="Страницы">
      <IconButton label="Предыдущая страница" size={buttonSize} variant="ghost" icon={chevronLeft}
        disabled={page === 1} onClick={() => onChange(page - 1)} />
      {pages.map(number => number === null ? (
        <div className="page-anchor" key="more" ref={anchor}
          onKeyDown={onKeyDown}>
          <Button size={buttonSize} variant="secondary" aria-label="Выбрать страницу"
            aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}>…</Button>
          {open && <PagePicker initial={page <= 2 ? 3 : page - 1} count={count}
            onPick={next => { close(); onChange(next); }} />}
        </div>
      ) : (
        <Button key={number} size={buttonSize} variant={page === number ? "primary" : "secondary"}
          aria-current={page === number ? "page" : undefined} onClick={() => onChange(number)}>
          {number}
        </Button>
      ))}
      <IconButton label="Следующая страница" className="page-next" size={buttonSize} variant="ghost"
        icon={chevronLeft} disabled={page === count} onClick={() => onChange(page + 1)} />
    </nav>
  );
}
