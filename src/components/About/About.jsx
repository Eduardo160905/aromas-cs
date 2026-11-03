import { about } from "../../data/content.js";
import { useReveal } from "../../hooks/useReveal.js";
import "./About.css";

export default function About() {
  const ref = useReveal();
  return (
    <section id="sobre" className="about section" aria-labelledby="about-title">
      <div ref={ref} className="about__inner container reveal">
        <span className="eyebrow">{about.eyebrow}</span>
        <h2 id="about-title" className="about__title">
          {about.title}
        </h2>
        {about.paragraphs.map((p, i) => (
          <p key={i} className="about__text">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
