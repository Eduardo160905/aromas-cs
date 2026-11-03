import { useState } from "react";
import "./ProductImage.css";

/**
 * Foto do produto com proporção fixa.
 * Se a foto não existir ou não carregar, mostra um monograma elegante
 * no lugar, para o card nunca ficar quebrado.
 */
export default function ProductImage({ src, alt, ratio = "4 / 5", eager = false, className = "" }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={`pimg ${loaded ? "is-loaded" : ""} ${className}`} style={{ aspectRatio: ratio }}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="pimg__fallback" role="img" aria-label={alt}>
          <span className="pimg__mono" aria-hidden="true">
            {(alt || "A").trim().charAt(0).toUpperCase()}
          </span>
          <span className="pimg__note" aria-hidden="true">Foto em breve</span>
        </div>
      )}
    </div>
  );
}
