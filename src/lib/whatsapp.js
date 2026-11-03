import { STORE } from "../config/store.js";
import { formatPrice, shouldShowPrice, priceOf } from "./format.js";

/** Único lugar do site que monta links do WhatsApp. */
export function getWhatsAppLink(message = STORE.MESSAGES.general) {
  return `https://wa.me/${STORE.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Nome completo do item, com a fragrância quando houver. */
export function itemLabel(product, variantName) {
  return variantName && variantName !== product.name ? `${product.name} (${variantName})` : product.name;
}

/** Mensagem certa para cada situação do produto. */
export function getProductMessage(product, variantName) {
  const label = itemLabel(product, variantName);
  let template;
  if (product.available === false) template = STORE.MESSAGES.unavailable;
  else if (product.whatsappMessage) template = product.whatsappMessage;
  else if (!shouldShowPrice(product)) template = STORE.MESSAGES.productNoPrice;
  else template = STORE.MESSAGES.product;
  return template.replaceAll("{produto}", label);
}

export function getProductWhatsAppLink(product, variantName) {
  return getWhatsAppLink(getProductMessage(product, variantName));
}

/** Mensagem do pedido com vários itens da sacola. */
export function getBagWhatsAppLink(lines) {
  const showTotal = lines.every((l) => shouldShowPrice(l.product));
  let msg = `${STORE.MESSAGES.bagIntro}\n\n`;
  let total = 0;
  for (const { product, variantName, qty } of lines) {
    const label = itemLabel(product, variantName);
    if (shouldShowPrice(product)) {
      const subtotal = priceOf(product, variantName) * qty;
      total += subtotal;
      msg += `• ${qty}x ${label} - ${formatPrice(subtotal)}\n`;
    } else {
      msg += `• ${qty}x ${label} - consultar preço\n`;
    }
  }
  if (showTotal) msg += `\nTotal: ${formatPrice(total)}\n`;
  msg += `\n${STORE.MESSAGES.bagOutro}`;
  return getWhatsAppLink(msg);
}
