import { benefits } from "../../data/content.js";
import { useReveal } from "../../hooks/useReveal.js";
import Icon from "../Icon/Icon.jsx";
import "./Benefits.css";

export default function Benefits() {
  const ref = useReveal();

  return (
    <section className="benefits" aria-labelledby="benefits-title">
      <div className="container">
        <h2 id="benefits-title" className="benefits__title">
          Escolha com confiança
        </h2>
        <ul ref={ref} className="benefits__list reveal">
          {benefits.map((b) => (
            <li key={b.title} className="benefit">
              <span className="benefit__icon">
                <Icon name={b.icon} size={22} strokeWidth={1.3} />
              </span>
              <h3 className="benefit__title">{b.title}</h3>
              <p className="benefit__text">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
