import { STORE } from "../../config/store.js";
import { formatPrice, shouldShowPrice, priceRange } from "../../lib/format.js";
import { getProductWhatsAppLink } from "../../lib/whatsapp.js";
import { useBag } from "../../context/BagContext.jsx";
import { useSheet } from "../../context/SheetContext.jsx";
import ProductImage from "../ProductImage/ProductImage.jsx";
import Icon from "../Icon/Icon.jsx";
import "./ProductCard.css";

/**
 * Card de produto. Não sabe quais produtos existem: só recebe um.
 * Toda a regra (preço, disponibilidade, fragrâncias, selo) vem dos dados.
 */
export default function ProductCard({ product, categoryName = "", size = "default", eager = false }) {
  const bag = useBag();
  const { openProduct } = useSheet();

  const variants = product.variants || [];
  const hasChoice = variants.length > 1;
  const single = variants.length === 1 ? variants[0].name : null;
  const available = product.available !== false;
  const showPrice = shouldShowPrice(product);

  const addToBag = () => (hasChoice ? openProduct(product) : bag.add(product, single));

  return (
    <article className={`pcard pcard--${size} ${available ? "" : "is-unavailable"}`}>
      <button type="button" className="pcard__media" onClick={() => openProduct(product)} aria-label={`Ver detalhes de ${product.name}`}>
        <ProductImage src={product.image} alt={product.name} eager={eager} />
        <span className="pcard__tags">
          {!available && <span className="tag tag--muted">Indisponível</span>}
          {available && product.badge && <span className="tag">{product.badge}</span>}
        </span>
        {hasChoice && <span className="pcard__count">{variants.length} {product.variantLabelPlural || (product.variantLabel ? `${product.variantLabel.toLowerCase()}s` : "fragrâncias")}</span>}
      </button>

      <div className="pcard__body">
        {categoryName && <p className="pcard__cat">{categoryName}</p>}
        <h3 className="pcard__name">
          <button type="button" onClick={() => openProduct(product)}>
            {product.name}
          </button>
        </h3>
        {single && <p className="pcard__variant">{single}</p>}
        <p className="pcard__desc">{product.description}</p>

        <div className="pcard__foot">
          <p className="pcard__price">{showPrice ? (priceRange(product).varies ? <><span className="pcard__from">A partir de</span> {formatPrice(priceRange(product).min)}</> : formatPrice(product.price)) : <span className="pcard__ask">Consultar preço</span>}</p>

          <div className="pcard__actions">
            {!available ? (
              <a className="btn btn--ghost pcard__cta" href={getProductWhatsAppLink(product)} target="_blank" rel="noopener noreferrer">
                <Icon name="bell" />
                Avise-me
              </a>
            ) : hasChoice ? (
              <button type="button" className="btn btn--primary pcard__cta" onClick={() => openProduct(product)}>
                Quero este
              </button>
            ) : (
              <a className="btn btn--primary pcard__cta" href={getProductWhatsAppLink(product, single)} target="_blank" rel="noopener noreferrer">
                Quero este
              </a>
            )}
            {available && STORE.ENABLE_BAG && (
              <button type="button" className="pcard__bag" onClick={addToBag} aria-label={hasChoice ? `Escolher ${(product.variantLabel || "fragrância").toLowerCase()} de ${product.name} para a sacola` : `Adicionar ${product.name} à sacola`}>
                <Icon name="bagPlus" size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
