import { getWhatsAppLink } from "../../lib/whatsapp.js";
import { useSheet } from "../../context/SheetContext.jsx";
import { useBag } from "../../context/BagContext.jsx";
import Icon from "../Icon/Icon.jsx";
import "./WhatsAppFloat.css";

export default function WhatsAppFloat() {
  const { product } = useSheet();
  const bag = useBag();
  if (product || bag.isOpen) return null;
  return (
    <a className="wa-float" href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Aromas CS no WhatsApp">
      <Icon name="whatsapp" size={26} />
      <span className="wa-float__label">Fale com a gente</span>
    </a>
  );
}
