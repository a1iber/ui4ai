import { useEffect, useRef, useState } from "react";

export function usePopup(disabled = false) {
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  useEffect(() => {
    if (!open) return;
    if (disabled) {
      setOpen(false);
      return;
    }
    const node = anchor.current;
    const active = node.querySelector('[aria-checked="true"]') ||
      node.querySelector('[role="menuitemradio"], [role="spinbutton"]');
    active?.focus({ preventScroll: true });
    function outside(event) {
      if (!anchor.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, disabled]);

  function close() {
    setOpen(false);
    anchor.current?.querySelector("button").focus({ preventScroll: true });
  }

  function onKeyDown(event) {
    if (open && event.key === "Escape") {
      event.stopPropagation();
      close();
    }
  }

  return { open, setOpen, close, anchor, onKeyDown };
}
