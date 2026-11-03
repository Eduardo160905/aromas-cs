import { STORE } from "../config/store.js";

const formatter = new Intl.NumberFormat(STORE.LOCALE, {
  style: "currency",
  currency: STORE.CURRENCY,
});

export function formatPrice(value) {
  return formatter.format(Number(value) || 0);
}

/** O preço só aparece se a chave geral E o produto permitirem. */
export function shouldShowPrice(product) {
  return STORE.SHOW_PRICES && product.showPrice !== false && typeof product.price === "number";
}

/** Preço de uma opção: usa o price da variante quando ela tem um, senão o do produto. */
export function priceOf(product, variantName) {
  const v = (product.variants || []).find((x) => x.name === variantName);
  return typeof v?.price === "number" ? v.price : product.price;
}

/** Menor preço entre as opções e se elas têm preços diferentes. */
export function priceRange(product) {
  const prices = (product.variants || []).map((v) => (typeof v.price === "number" ? v.price : product.price));
  if (!prices.length) return { min: product.price, varies: false };
  const min = Math.min(...prices);
  return { min, varies: prices.some((p) => p !== min) };
}

/** Remove acentos e deixa minúsculo, para a busca achar "acucar" em "Açúcar". */
export function normalize(text = "") {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}
