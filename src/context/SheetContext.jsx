import { createContext, useContext, useState } from "react";

/** Controla a janela de detalhes do produto (escolha de fragrância). */
const SheetContext = createContext(null);

export function SheetProvider({ children }) {
  const [product, setProduct] = useState(null);
  return (
    <SheetContext.Provider value={{ product, openProduct: setProduct, closeProduct: () => setProduct(null) }}>
      {children}
    </SheetContext.Provider>
  );
}

export const useSheet = () => useContext(SheetContext);
