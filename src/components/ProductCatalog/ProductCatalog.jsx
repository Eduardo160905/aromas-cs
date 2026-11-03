import { useDeferredValue, useMemo, useState } from "react";
import { useCatalog } from "../../context/CatalogContext.jsx";
import { filterProducts, getCategoryName, getUsedCategories, sortProducts, SORT_OPTIONS } from "../../services/catalog.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import ProductCard from "../ProductCard/ProductCard.jsx";
import Icon from "../Icon/Icon.jsx";
import "./ProductCatalog.css";

export default function ProductCatalog() {
  const { products, categories, loading, error } = useCatalog();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("bestsellers");
  const deferredQuery = useDeferredValue(query);

  const filters = useMemo(() => [{ id: "all", name: "Todos" }, ...getUsedCategories(categories, products)], [categories, products]);
  const visible = useMemo(() => sortProducts(filterProducts(products, { category, query: deferredQuery }), sort), [products, category, deferredQuery, sort]);

  const reset = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <section id="catalogo" className="catalog section" aria-labelledby="catalog-title">
      <div className="container">
        <header className="section-head">
          <span className="eyebrow">Catálogo</span>
          <h2 id="catalog-title">Nosso catálogo</h2>
          <p>Encontre o aroma que combina com o seu momento.</p>
        </header>
      </div>

      <div className="catalog__toolbar">
        <div className="container catalog__toolbar-inner">
          <label className="search">
            <span className="sr-only">Buscar produto ou fragrância</span>
            <Icon name="search" size={18} />
            <input
              type="search"
              placeholder="Buscar produto ou fragrância..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              enterKeyHint="search"
            />
            {query && (
              <button type="button" className="search__clear" onClick={() => setQuery("")} aria-label="Limpar busca">
                <Icon name="close" size={16} />
              </button>
            )}
          </label>

          <div className="chips" role="group" aria-label="Filtrar por categoria">
            {filters.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${category === c.id ? "is-active" : ""}`}
                aria-pressed={category === c.id}
                onClick={() => setCategory(c.id)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="catalog__bar">
          <p className="catalog__count" aria-live="polite">
            {loading
              ? "Carregando produtos..."
              : deferredQuery.trim()
              ? `${visible.length} ${visible.length === 1 ? "resultado" : "resultados"}`
              : `${visible.length} ${visible.length === 1 ? "produto" : "produtos"}`}
          </p>
          <label className="sort">
            <span className="sort__label">Ordenar por</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={16} />
          </label>
        </div>

        {error && (
          <div className="empty">
            <p className="empty__title">Não foi possível carregar o catálogo.</p>
            <p>Tente atualizar a página ou fale com a gente pelo WhatsApp.</p>
          </div>
        )}

        {loading ? (
          <div className="grid" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="skeleton">
                <div className="skeleton__img" />
                <div className="skeleton__line" />
                <div className="skeleton__line skeleton__line--short" />
              </div>
            ))}
          </div>
        ) : visible.length > 0 ? (
          <div className="grid" key={`${category}-${sort}`}>
            {visible.map((p, i) => (
              <div className="grid__item" key={p.key || p.id} style={{ "--i": Math.min(i, 12) }}>
                <ProductCard product={p} categoryName={getCategoryName(categories, p.category)} eager={i < 2} />
              </div>
            ))}
          </div>
        ) : (
          !error && (
            <div className="empty">
              <span className="empty__icon">
                <Icon name="drop" size={26} strokeWidth={1.2} />
              </span>
              <p className="empty__title">Nenhum produto encontrado.</p>
              <p>
                {query ? `Não achamos nada para "${query}". ` : "Ainda não há produtos nesta categoria. "}
                Tente outra busca ou peça uma sugestão pelo WhatsApp.
              </p>
              <div className="empty__actions">
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  Ver todos os produtos
                </button>
                <a className="btn btn--primary" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" />
                  Pedir sugestão
                </a>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
