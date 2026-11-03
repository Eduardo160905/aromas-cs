import { useEffect, useState } from "react";
import { STORE } from "../../config/store.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import { useBag } from "../../context/BagContext.jsx";
import Icon from "../Icon/Icon.jsx";
import "./Header.css";

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bag = useBag();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    if (!menuOpen) return;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <>
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}>
      <div className="header__inner container">
        <a href="#inicio" className="brand" onClick={close} aria-label={`${STORE.STORE_NAME}, voltar ao início`}>
          <img src="images/logo.png" alt="" width="40" height="40" className="brand__logo" />
          <span className="brand__text">
            <span className="brand__name">{STORE.STORE_NAME}</span>
            <span className="brand__sub">por {STORE.STORE_OWNER}</span>
          </span>
        </a>

        <nav className="nav" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          {STORE.ENABLE_BAG && (
            <button type="button" className="icon-btn bag-btn" onClick={bag.open} aria-label={`Abrir sacola, ${bag.count} ${bag.count === 1 ? "item" : "itens"}`}>
              <Icon name="bag" size={22} />
              {bag.count > 0 && (
                <span className="bag-btn__count" aria-hidden="true">
                  {bag.count}
                </span>
              )}
            </button>
          )}
          <a className="btn btn--primary header__wa" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" />
            Falar no WhatsApp
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" className="mobile-menu" hidden={!menuOpen}>
        <nav aria-label="Menu" className="mobile-menu__nav">
          {NAV.map((item, i) => (
            <a key={item.href} href={item.href} onClick={close} style={{ "--i": i }}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--primary btn--block" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" onClick={close}>
            <Icon name="whatsapp" />
            Falar no WhatsApp
          </a>
          <a className="mobile-menu__ig" href={STORE.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" size={18} /> {STORE.INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
    </>
  );
}
