import { useCatalog } from "../../context/CatalogContext.jsx";
import { getCategoryName, getFeatured } from "../../services/catalog.js";
import { useReveal } from "../../hooks/useReveal.js";
import ProductCard from "../ProductCard/ProductCard.jsx";
import "./FeaturedProducts.css";

/** Mostra automaticamente os produtos com featured: true. */
export default function FeaturedProducts() {
  const { products, categories } = useCatalog();
  const ref = useReveal();
  const featured = getFeatured(products, 3);
  if (!featured.length) return null;

  return (
    <section className="featured section" aria-labelledby="featured-title">
      <div className="container">
        <header className="section-head section-head--center">
          <span className="eyebrow">Seleção especial</span>
          <h2 id="featured-title">Favoritos da Aromas CS</h2>
          <p>Uma seleção para começar a conhecer a marca.</p>
        </header>
        <div ref={ref} className="featured__grid reveal" style={{ "--cols": featured.length }}>
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} size="large" categoryName={getCategoryName(categories, p.category)} />
          ))}
        </div>
      </div>
    </section>
  );
}
