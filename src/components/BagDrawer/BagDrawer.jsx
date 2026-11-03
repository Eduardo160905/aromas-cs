import { useBag } from "../../context/BagContext.jsx";
import { useModal } from "../../hooks/useModal.js";
import { formatPrice, shouldShowPrice, priceOf } from "../../lib/format.js";
import { getBagWhatsAppLink } from "../../lib/whatsapp.js";
import ProductImage from "../ProductImage/ProductImage.jsx";
import Icon from "../Icon/Icon.jsx";
import "./BagDrawer.css";

export default function BagDrawer() {
  const bag = useBag();
  const ref = useModal(bag.isOpen, bag.close);
  if (!bag.isOpen) return null;

  const allPriced = bag.lines.every((l) => shouldShowPrice(l.product));
  const total = bag.lines.reduce((s, l) => s + (shouldShowPrice(l.product) ? priceOf(l.product, l.variantName) * l.qty : 0), 0);

  return (
    <div className="drawer" role="presentation">
      <div className="drawer__scrim" onClick={bag.close} />
      <aside ref={ref} className="drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <header className="drawer__head">
          <h2 id="drawer-title">Sua sacola</h2>
          <button type="button" className="icon-btn" onClick={bag.close} aria-label="Fechar sacola">
            <Icon name="close" size={22} />
          </button>
        </header>

        {bag.lines.length === 0 ? (
          <div className="drawer__empty">
            <Icon name="bag" size={34} strokeWidth={1.1} />
            <p className="drawer__empty-title">Sua sacola está vazia.</p>
            <p>Escolha seus aromas no catálogo e envie tudo em um único pedido.</p>
            <a href="#catalogo" className="btn btn--ghost" onClick={bag.close}>
              Ver catálogo
            </a>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {bag.lines.map((l, i) => {
                const variant = l.product.variants?.find((v) => v.name === l.variantName);
                const img = l.product.variants?.length > 1 ? variant?.image ?? null : l.product.image;
                return (
                  <li key={`${l.productId}-${l.variantName}`} className="line">
                    <span className="line__img">
                      <ProductImage src={img} alt="" ratio="1 / 1" />
                    </span>
                    <div className="line__info">
                      <p className="line__name">{l.product.name}</p>
                      {l.variantName && l.variantName !== l.product.name && <p className="line__variant">{l.variantName}</p>}
                      <div className="qty">
                        <button type="button" onClick={() => bag.setQty(i, l.qty - 1)} aria-label={`Diminuir quantidade de ${l.product.name}`}>
                          <Icon name="minus" size={16} />
                        </button>
                        <span aria-live="polite">{l.qty}</span>
                        <button type="button" onClick={() => bag.setQty(i, l.qty + 1)} aria-label={`Aumentar quantidade de ${l.product.name}`}>
                          <Icon name="plus" size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="line__right">
                      <p className="line__price">{shouldShowPrice(l.product) ? formatPrice(priceOf(l.product, l.variantName) * l.qty) : "Consultar"}</p>
                      <button type="button" className="line__remove" onClick={() => bag.setQty(i, 0)}>
                        Remover
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <footer className="drawer__foot">
              <div className="drawer__total">
                <span>{allPriced ? "Total" : "Total dos itens com preço"}</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <a className="btn btn--primary btn--block" href={getBagWhatsAppLink(bag.lines)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                Enviar pedido no WhatsApp
              </a>
              <p className="drawer__note">O pedido abre no WhatsApp com a lista pronta. A confirmação é feita no atendimento.</p>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
