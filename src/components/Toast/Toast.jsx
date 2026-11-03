import { useBag } from "../../context/BagContext.jsx";
import Icon from "../Icon/Icon.jsx";
import "./Toast.css";

export default function Toast() {
  const bag = useBag();
  return (
    <div className="toast-region" role="status" aria-live="polite">
      {bag.toast && (
        <div className="toast" key={bag.toast.id}>
          <span className="toast__icon">
            <Icon name="check" size={16} strokeWidth={2} />
          </span>
          <span className="toast__text">
            <strong>Adicionado à sacola</strong>
            <span>{bag.toast.text}</span>
          </span>
          <button
            type="button"
            className="toast__btn"
            onClick={() => {
              bag.dismissToast();
              bag.open();
            }}
          >
            Ver sacola
          </button>
        </div>
      )}
    </div>
  );
}
