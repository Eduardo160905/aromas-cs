import { finalCta } from "../../data/content.js";
import { STORE } from "../../config/store.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import { useReveal } from "../../hooks/useReveal.js";
import Icon from "../Icon/Icon.jsx";
import "./FinalCTA.css";

export default function FinalCTA() {
  const ref = useReveal();
  return (
    <section id="contato" className="final" aria-labelledby="final-title">
      <div ref={ref} className="final__inner container reveal">
        <img src="images/logo.png" alt="" width="64" height="64" className="final__logo" loading="lazy" />
        <h2 id="final-title" className="final__title">
          {finalCta.title}
        </h2>
        <p className="final__text">{finalCta.text}</p>
        <a className="btn btn--light" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" />
          {finalCta.button}
        </a>
        <a className="final__ig" href={STORE.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          <Icon name="instagram" size={18} />
          {STORE.INSTAGRAM_HANDLE}
        </a>
      </div>
    </section>
  );
}
