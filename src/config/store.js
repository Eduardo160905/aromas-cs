/**
 * CONFIGURAÇÃO GERAL DA LOJA
 * ------------------------------------------------------------
 * Tudo que é "da loja" fica aqui. Mudou o WhatsApp, o Instagram
 * ou o nome? Altere apenas este arquivo e o site inteiro atualiza.
 */

export const STORE = {
  // Identidade
  STORE_NAME: "Aromas CS",
  STORE_OWNER: "Carol Schüller",
  STORE_TAGLINE: "Seu aroma. Sua essência.",
  STORE_DESCRIPTION:
    "Aromas para a casa e cuidados para o corpo, escolhidos com carinho para transformar o dia a dia em momentos de bem-estar.",

  // WhatsApp: só números, com DDI 55 + DDD + número (sem espaços, traços ou +)
  WHATSAPP_NUMBER: "5555996515806",

  // Instagram
  INSTAGRAM_URL: "https://www.instagram.com/aromascs/",
  INSTAGRAM_HANDLE: "@aromascs",

  // Preço
  CURRENCY: "BRL",
  LOCALE: "pt-BR",
  // Chave geral: false esconde o preço de TODOS os produtos de uma vez,
  // mesmo dos que têm showPrice: true.
  SHOW_PRICES: true,

  // Sacola: permite juntar vários itens e mandar um único pedido no WhatsApp.
  // Coloque false para deixar só o botão "Quero este" de cada produto.
  ENABLE_BAG: true,

  // Mensagens do WhatsApp. {produto} é trocado pelo nome do produto.
  MESSAGES: {
    general:
      "Olá! Conheci a Aromas CS pelo catálogo e gostaria de saber mais sobre os produtos.",
    product: "Olá! Vi o produto {produto} no catálogo da Aromas CS e gostaria de saber mais.",
    productNoPrice: "Olá! Gostaria de consultar o preço e a disponibilidade do produto {produto}.",
    unavailable: "Olá! Gostaria de saber quando o produto {produto} volta a ficar disponível.",
    gift: "Olá! Quero montar um presente com produtos da Aromas CS. Pode me ajudar?",
    bagIntro: "Olá! Gostaria de fazer o seguinte pedido na Aromas CS:",
    bagOutro: "Aguardo a confirmação, obrigada!",
  },
};
