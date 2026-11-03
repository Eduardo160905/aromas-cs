/**
 * Fotos hospedadas no Google Drive.
 * Use drive("ID") nos produtos. O ID é o trecho entre /d/ e /view no link
 * de compartilhamento (o arquivo precisa estar como "qualquer pessoa com o link").
 * Recomendação: com o tempo, salve as fotos em public/products/ e troque
 * drive("...") por "products/nome-do-arquivo.webp". Arquivo local carrega
 * mais rápido e não depende do Drive.
 */
export function drive(id, width = 700) {
  if (!id) return null;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}
