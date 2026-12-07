import { useEffect, useState } from "react";
import { STORE } from "../../config/store.js";
import { useSheet } from "../../context/SheetContext.jsx";
import { useBag } from "../../context/BagContext.jsx";
import { useCatalog } from "../../context/CatalogContext.jsx";
import { useModal } from "../../hooks/useModal.js";
import { formatPrice, shouldShowPrice, priceOf } from "../../lib/format.js";
import { getProductWhatsAppLink } from "../../lib/whatsapp.js";
import { getCategoryName } from "../../services/catalog.js";
import ProductImage from "../ProductImage/ProductImage.jsx";
import Icon from "../Icon/Icon.jsx";
import "./ProductSheet.css";

/** Janela de detalhes: foto grande, fragrâncias e botões de pedido. */
export default function ProductSheet() {
  const { product, closeProduct } = useSheet();
  const { categories } = useCatalog();
  const bag = useBag();
  const [selected, setSelected] = useState(null);
  const ref = useModal(Boolean(product), closeProduct);

  useEffect(() => {
    setSelected(product?.variants?.length ? product.variants[0].name : null);
  }, [product]);

  if (!product) return null;

  const variants = product.variants || [];
  const variant = variants.find((v) => v.name === selected);
  const available = product.available !== false;
  // Foto da fragrância escolhida; se a fragrância não tem foto, não mostramos foto de outra.
  // variantImages: false → as opções não têm foto própria; mostra sempre a capa
  const ownImages = product.variantImages !== false;
  const image = ownImages && variants.length > 1 ? variant?.image ?? null : product.image;
  const imageAlt = variant && variants.length > 1 ? `${product.name}, ${(product.variantLabel || "fragrância").toLowerCase()} ${variant.name}` : product.name;

  const addAndClose = () => {
    bag.add(product, selected);
    closeProduct();
  };

  return (
    <div className="sheet" role="presentation">
      <div className="sheet__scrim" onClick={closeProduct} />
      <div ref={ref} className="sheet__panel" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <button type="button" className="sheet__close" onClick={closeProduct} aria-label="Fechar">
          <Icon name="close" size={22} />
        </button>

        <div className="sheet__media">
          <ProductImage key={image || selected} src={image} alt={imageAlt} ratio="1 / 1" eager />
        </div>

        <div className="sheet__body">
          <p className="sheet__cat">{getCategoryName(categories, product.category)}</p>
          <h2 id="sheet-title" className="sheet__title">
            {product.name}
          </h2>
          <p className="sheet__desc">{product.description}</p>
          <p className="sheet__price">
            {shouldShowPrice(product) ? formatPrice(priceOf(product, selected)) : <span className="sheet__ask">Consultar preço</span>}
            {!available && <span className="tag tag--muted">Indisponível</span>}
          </p>

          {variants.length > 1 && (
            <fieldset className="variants">
              <legend className="variants__legend">
                {product.variantLabel || "Fragrância"} <span>{variants.length} opções</span>
              </legend>
              <div className="variants__list">
                {variants.map((v) => (
                  <label key={v.name} className={`variant ${selected === v.name ? "is-selected" : ""}`}>
                    <input type="radio" name="variant" value={v.name} checked={selected === v.name} onChange={() => setSelected(v.name)} />
                    {ownImages && (
                      <span className="variant__thumb">
                        <ProductImage src={v.image} alt="" ratio="1 / 1" />
                      </span>
                    )}
                    <span className="variant__text">
                      <span className="variant__name">{v.name}</span>
                      {v.notes && <span className="variant__insp">{v.notes}</span>}
                      {v.inspiration && <span className="variant__insp">Inspirado em {v.inspiration}</span>}
                    </span>
                    <span className="variant__check" aria-hidden="true">
                      <Icon name="check" size={16} strokeWidth={2} />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {variants.length === 1 && (
            <p className="sheet__single">
              {product.variantLabel || "Fragrância"}: {variants[0].name}
              {variants[0].inspiration && <span className="variant__insp">Inspirado em {variants[0].inspiration}</span>}
            </p>
          )}
        </div>

        <div className="sheet__actions">
          {available ? (
            <>
              <a className="btn btn--primary" href={getProductWhatsAppLink(product, selected)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                Quero este
              </a>
              {STORE.ENABLE_BAG && (
                <button type="button" className="btn btn--ghost" onClick={addAndClose}>
                  <Icon name="bagPlus" />
                  Adicionar à sacola
                </button>
              )}
            </>
          ) : (
            <a className="btn btn--primary" href={getProductWhatsAppLink(product, selected)} target="_blank" rel="noopener noreferrer">
              <Icon name="bell" />
              Avise-me quando chegar
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
