import { useEffect, useRef } from "react";

/**
 * Comportamento comum de janelas: trava a rolagem, fecha no Esc,
 * mantém o foco dentro e devolve o foco ao fechar.
 */
export function useModal(isOpen, onClose) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement;
    document.body.classList.add("no-scroll");
    const node = ref.current;
    const focusables = () =>
      node ? [...node.querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])')] : [];
    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e) => {
      if (e.key === "Escape") closeRef.current();
      if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
      previous?.focus?.();
    };
  }, [isOpen]);
  return ref;
}
