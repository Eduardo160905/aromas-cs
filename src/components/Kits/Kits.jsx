import { kits } from "../../data/content.js";
import { STORE } from "../../config/store.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import { useReveal } from "../../hooks/useReveal.js";
import Icon from "../Icon/Icon.jsx";
import "./Kits.css";

export default function Kits() {
  const ref = useReveal();
  return (
    <section className="kits section" aria-labelledby="kits-title">
      {/* foto decorativa de fundo: lírios e vela à direita, espaço livre à esquerda para o texto */}
      <img className="kits__bg" src={kits.image} alt={kits.imageAlt} width="1668" height="943" loading="lazy" decoding="async" />
      <div ref={ref} className="kits__inner container reveal">
        <div className="kits__copy">
          <span className="eyebrow">{kits.eyebrow}</span>
          <h2 id="kits-title" className="kits__title">
            {kits.title}
          </h2>
          <p className="kits__text">{kits.text}</p>
          <ul className="kits__occasions">
            {kits.occasions.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <a className="btn btn--primary" href={getWhatsAppLink(STORE.MESSAGES.gift)} target="_blank" rel="noopener noreferrer">
            <Icon name="gift" />
            {kits.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
