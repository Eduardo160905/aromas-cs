/**
 * CAMADA DE DADOS DO CATÁLOGO
 * ------------------------------------------------------------
 * A interface nunca importa products.js diretamente: ela chama estas
 * funções. Para migrar para Supabase (ou outro banco), basta trocar o
 * corpo de getProducts() e getCategories() por uma consulta. Os
 * componentes continuam iguais. Veja o exemplo no README.
 */
import { products } from "../data/products.js";
import { categories } from "../data/categories.js";
import { normalize, priceOf, priceRange, shouldShowPrice } from "../lib/format.js";

const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999) || a.name.localeCompare(b.name, "pt-BR");

export async function getProducts() {
  return [...products].sort(byOrder);
}

export async function getCategories() {
  return categories;
}

/**
 * Uma opção (fragrância/modelo) vira um item próprio na busca: mesma id do produto
 * (para sacola e WhatsApp funcionarem), mas só com aquela opção, a foto e o preço dela.
 */
function variantItem(p, v) {
  return {
    ...p,
    key: `${p.id}::${v.name}`,
    variantOf: p.name,
    price: priceOf(p, v.name),
    image: p.variantImages === false ? p.image : v.image ?? null, // sem foto da opção, não mostramos foto de outra
    variants: [v],
  };
}

/**
 * Filtra por categoria e por texto.
 * Sem busca: devolve os produtos (coleções) normalmente.
 * Com busca: devolve cada fragrância ou modelo que combina com o texto como um item separado.
 * Buscar o nome do produto ("essência 100ml") traz todas as opções dele; buscar o nome da
 * fragrância ("lavanda") traz essa fragrância em todos os produtos que a têm.
 */
export function filterProducts(list, { category = "all", query = "" } = {}) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const inCategory = list.filter((p) => category === "all" || p.category === category);
  if (!words.length) return inCategory;
  const matches = (text) => {
    const hay = normalize(text);
    return words.every((w) => hay.includes(w));
  };
  const out = [];
  for (const p of inCategory) {
    const base = [p.name, p.description].join(" ");
    const variants = p.variants || [];
    if (!variants.length) {
      if (matches(base)) out.push(p);
      continue;
    }
    for (const v of variants) {
      if (matches([base, v.name, v.notes || "", v.inspiration || ""].join(" "))) out.push(variantItem(p, v));
    }
  }
  return out;
}

/** Opções de ordenação mostradas no catálogo. */
export const SORT_OPTIONS = [
  { id: "bestsellers", name: "Mais vendidos" },
  { id: "az", name: "Ordem alfabética (A-Z)" },
  { id: "price-desc", name: "Maior preço" },
];

/**
 * Ordena a lista sem alterar a original.
 * Mais vendidos: produtos com bestseller (1, 2, 3...) primeiro, depois a ordem normal.
 * Maior preço: usa o menor preço de cada produto; "Consultar preço" vai para o fim.
 */
export function sortProducts(list, sort = "bestsellers") {
  const out = [...list];
  const label = (p) => (p.variantOf ? `${p.name} ${p.variants[0].name}` : p.name);
  if (sort === "az") return out.sort((a, b) => label(a).localeCompare(label(b), "pt-BR"));
  if (sort === "price-desc") {
    const val = (p) => (shouldShowPrice(p) ? priceRange(p).min : -1);
    return out.sort((a, b) => val(b) - val(a) || label(a).localeCompare(label(b), "pt-BR"));
  }
  const rank = (p) => (typeof p.bestseller === "number" ? p.bestseller : Infinity);
  return out.sort((a, b) => rank(a) - rank(b) || byOrder(a, b));
}

export function getFeatured(list, limit = 3) {
  return list.filter((p) => p.featured).slice(0, limit);
}

/** Só categorias que têm pelo menos um produto. */
export function getUsedCategories(cats, list) {
  const used = new Set(list.map((p) => p.category));
  return cats.filter((c) => used.has(c.id));
}

export function countFragrances(list) {
  const names = new Set();
  list.forEach((p) => (p.variants || []).forEach((v) => names.add(normalize(v.name))));
  return names.size;
}

export function getCategoryName(cats, id) {
  return cats.find((c) => c.id === id)?.name ?? "";
}
