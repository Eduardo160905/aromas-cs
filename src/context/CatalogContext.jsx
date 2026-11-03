import { createContext, useContext, useEffect, useState } from "react";
import { getCategories, getProducts } from "../services/catalog.js";

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [state, setState] = useState({ products: [], categories: [], loading: true, error: null });

  useEffect(() => {
    let alive = true;
    Promise.all([getProducts(), getCategories()])
      .then(([products, categories]) => alive && setState({ products, categories, loading: false, error: null }))
      .catch((error) => alive && setState((s) => ({ ...s, loading: false, error })));
    return () => {
      alive = false;
    };
  }, []);

  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}

export const useCatalog = () => useContext(CatalogContext);
