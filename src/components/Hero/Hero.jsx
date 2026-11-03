import { hero } from "../../data/content.js";
import { getWhatsAppLink } from "../../lib/whatsapp.js";
import Icon from "../Icon/Icon.jsx";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__copy">
          <span className="eyebrow hero__eyebrow">{hero.eyebrow}</span>
          <h1 id="hero-title" className="hero__title">
            {hero.title.split(". ").map((part, i, arr) => (
              <span key={i} className="hero__line">
                {i === arr.length - 1 ? <em>{part}</em> : `${part}.`}
              </span>
            ))}
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>
          <div className="hero__ctas">
            <a href="#catalogo" className="btn btn--primary">
              Ver catálogo
              <Icon name="arrow" />
            </a>
            <a href={getWhatsAppLink()} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__window">
          <div className="hero__arch">
            <img
              src={hero.image}
              alt={hero.imageAlt}
              width="1215"
              height="1295"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
