import { useId, useState } from "react";
import { faq } from "../../data/content.js";
import Icon from "../Icon/Icon.jsx";
import "./FAQ.css";

function Item({ q, a }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`faq__item ${open ? "is-open" : ""}`}>
      <h3>
        <button type="button" className="faq__q" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          <span>{q}</span>
          <span className="faq__icon" aria-hidden="true">
            <Icon name="plus" size={18} />
          </span>
        </button>
      </h3>
      <div id={id} className="faq__a" role="region">
        <div>
          <p>{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="duvidas" className="faq section" aria-labelledby="faq-title">
      <div className="faq__inner container">
        <header className="section-head">
          <span className="eyebrow">Dúvidas</span>
          <h2 id="faq-title">Perguntas frequentes</h2>
        </header>
        <div className="faq__list">
          {faq.map((item) => (
            <Item key={item.q} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
