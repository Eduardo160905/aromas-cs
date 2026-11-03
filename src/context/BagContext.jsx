import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useCatalog } from "./CatalogContext.jsx";

const BagContext = createContext(null);
const STORAGE_KEY = "aromascs_sacola_v2";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const { products } = useCatalog();
  const [items, setItems] = useState(load); // [{ productId, variantName, qty }]
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* navegador sem armazenamento: a sacola segue só nesta visita */
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((product, variantName = null) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.productId === product.id && x.variantName === variantName);
      if (i >= 0) return prev.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { productId: product.id, variantName, qty: 1 }];
    });
    setToast({ id: Date.now(), text: variantName ? `${product.name} · ${variantName}` : product.name });
  }, []);

  const setQty = useCallback((index, qty) => {
    setItems((prev) => (qty <= 0 ? prev.filter((_, j) => j !== index) : prev.map((x, j) => (j === index ? { ...x, qty } : x))));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  // Junta cada item com os dados atuais do produto (se o produto saiu do catálogo, some da sacola).
  const lines = useMemo(
    () =>
      items
        .map((it) => ({ ...it, product: products.find((p) => p.id === it.productId) }))
        .filter((l) => l.product),
    [items, products]
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);

  const value = { lines, count, add, setQty, clear, isOpen, open: () => setOpen(true), close: () => setOpen(false), toast, dismissToast: () => setToast(null) };
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export const useBag = () => useContext(BagContext);
