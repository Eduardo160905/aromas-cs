import { useCallback, useRef } from "react";

/**
 * Fade-in discreto quando o elemento entra na tela.
 * Usa "callback ref" para funcionar também em seções que só aparecem
 * depois que o catálogo carrega.
 */
export function useReveal() {
  const observer = useRef(null);
  return useCallback((el) => {
    observer.current?.disconnect();
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.current?.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0 }
    );
    observer.current.observe(el);
  }, []);
}
