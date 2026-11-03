import { STORE } from "../../config/store.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <img src="images/logo.png" alt="" width="44" height="44" loading="lazy" />
          <div>
            <p className="footer__name">{STORE.STORE_NAME}</p>
            <p className="footer__tagline">{STORE.STORE_TAGLINE}</p>
          </div>
        </div>
        <nav className="footer__nav" aria-label="Rodapé">
          <a href="#inicio">Início</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
          <a href={STORE.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>
      <div className="footer__bottom container">
        <p>
          © {year} {STORE.STORE_NAME}. Todos os direitos reservados.
        </p>
        <p>Por {STORE.STORE_OWNER}</p>
      </div>
    </footer>
  );
}
