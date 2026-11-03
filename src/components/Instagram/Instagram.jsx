import { instagram } from "../../data/content.js";
import { STORE } from "../../config/store.js";
import { useReveal } from "../../hooks/useReveal.js";
import Icon from "../Icon/Icon.jsx";
import "./Instagram.css";

export default function Instagram() {
  const ref = useReveal();
  return (
    <section className="insta" aria-labelledby="insta-title">
      <div ref={ref} className="insta__inner container reveal">
        <span className="insta__icon">
          <Icon name="instagram" size={26} strokeWidth={1.3} />
        </span>
        <div className="insta__copy">
          <h2 id="insta-title" className="insta__title">
            {instagram.title}
          </h2>
          <p className="insta__text">
            {instagram.text} <strong>{STORE.INSTAGRAM_HANDLE}</strong>
          </p>
        </div>
        <a className="btn btn--ghost" href={STORE.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          {instagram.button}
          <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}
