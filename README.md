# Aromas CS · Catálogo digital

Catálogo em React + Vite. Os produtos, as categorias, os textos e os contatos ficam em arquivos de dados separados dos componentes, então quase toda manutenção é editar um arquivo e publicar de novo.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/ para publicar
```

Na Vercel: framework "Vite", comando de build `npm run build`, pasta de saída `dist`. Ao subir para o GitHub, a Vercel publica sozinha.

## Onde fica cada coisa

| Quero mudar | Arquivo |
| --- | --- |
| Produtos, preços, fotos, fragrâncias | `src/data/products.js` |
| Categorias do filtro | `src/data/categories.js` |
| WhatsApp, Instagram, nome, mensagens | `src/config/store.js` |
| Textos (hero, sobre, benefícios, FAQ, presentes) | `src/data/content.js` |
| Cores, fontes, espaçamentos | `src/styles/tokens.css` |
| Fotos | `public/products/` e `public/images/` |

## 1. Alterar um produto

Abra `src/data/products.js`, encontre o bloco pelo `name` e troque o campo que quiser (`name`, `description`, `price`, `image`, `badge`...). Salve e publique.

## 2. Adicionar um produto

Copie um bloco inteiro `{ ... },` de um produto parecido, cole logo abaixo e troque os dados. Regras: o `id` não pode repetir; `category` precisa ser um `id` que existe em `categories.js`; `order` define a posição.

```js
{
  id: "vela-aromatica-g",
  name: "Vela Aromática G",
  category: "ambiente",
  description: "Versão maior da nossa vela perfumada.",
  price: 89.9,
  showPrice: true,
  image: "products/vela-g.webp",
  available: true,
  featured: false,
  badge: "Novidade",
  order: 2,
  variants: [
    { name: "À Flor da Pele", image: "products/vela-g-flor-da-pele.webp" },
  ],
},
```

Produto sem escolha de fragrância: `variants: []`.

Para mostrar em que perfume uma fragrância é inspirada, adicione `inspiration` na variante. O texto aparece embaixo do nome, como "Inspirado em La Vie Est Belle, de Lancôme":

```js
{ name: "Bella", image: "products/deo-colonia--bella.webp", inspiration: "La Vie Est Belle, de Lancôme" },
```

Para mostrar as notas de uma fragrância embaixo do nome, use `notes`, por exemplo `notes: "Maracujá e alecrim"`.

Quando as opções não são fragrâncias (cores ou modelos de um kit, por exemplo), use `variantLabel: "Modelo"` no produto. O card passa a mostrar "3 modelos" e a janela do produto mostra "Modelo" em vez de "Fragrância".

Se as opções não têm foto própria (tamanhos de caixinha, por exemplo), use `variantImages: false` no produto: a janela mostra sempre a capa e as opções aparecem sem miniatura.

Se uma opção custa diferente das outras, coloque `price` na variante: `{ name: "Cerâmica", image: "...", price: 80 }`. Ao escolher a opção, o preço da janela do produto muda, e o card mostra "A partir de" com o menor valor. A sacola e a mensagem do WhatsApp usam o preço da opção escolhida.

Para colocar um produto nos "Mais vendidos", que é a ordem padrão do catálogo, adicione `bestseller` com a posição: `bestseller: 1` aparece primeiro, `bestseller: 2` em seguida, e assim por diante. Os produtos sem esse campo vêm depois, na ordem de `order`. O filtro "Ordenar por" do catálogo também tem ordem alfabética e maior preço, e não precisa de configuração.

## 3. Remover um produto

Apague o bloco inteiro dele, do `{` até o `},`. Para tirar só por um tempo, use `available: false`: ele continua no site como "Indisponível" e o botão vira "Avise-me".

## 4. Alterar preços

Troque o número em `price`. Use ponto para os centavos: `29.9` aparece como R$ 29,90.

## 5. Esconder ou mostrar preço

Por produto: `showPrice: false` mostra "Consultar preço" e a mensagem do WhatsApp passa a pedir preço e disponibilidade. Para esconder de todos de uma vez: `SHOW_PRICES: false` em `src/config/store.js`.

## 6. Alterar categorias

Em `src/data/categories.js`, cada item tem `id` e `name`. O `name` é o que aparece no botão. Para criar uma categoria, adicione um item e use o `id` dela no `category` dos produtos. O filtro "Todos" é automático, e categoria sem produto não aparece.

## 7. Alterar o WhatsApp

Em `src/config/store.js`, campo `WHATSAPP_NUMBER`, só números: 55 + DDD + número. Todos os botões do site usam esse campo. As mensagens prontas ficam em `MESSAGES` no mesmo arquivo.

## 8. Alterar o Instagram

Em `src/config/store.js`: `INSTAGRAM_URL` (link) e `INSTAGRAM_HANDLE` (o @ que aparece escrito).

## 9. Onde colocar as imagens reais

Coloque em `public/products/` (de preferência `.webp`, uns 800px de largura, menos de 150 KB) e use no produto sem barra no começo: `image: "products/nome-do-arquivo.webp"`. Fotos institucionais (hero, Carol, presentes, logo) ficam em `public/images/`.

Várias fragrâncias ainda usam `drive("ID")`, que puxa a foto do Google Drive. Funciona, mas é mais lento e depende do arquivo continuar público. Aos poucos, baixe a foto, salve em `public/products/` e troque `drive("...")` pelo caminho do arquivo. Fragrância sem foto pode ficar com `image: null`: aparece um monograma no lugar, nunca a foto de outro produto.

## 10. Migrar para Supabase no futuro

A interface nunca lê `products.js` direto; ela chama `getProducts()` e `getCategories()` em `src/services/catalog.js`. A migração é trocar o corpo dessas duas funções:

```js
import { createClient } from "@supabase/supabase-js";
const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY);

export async function getProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*, variants(name, image)")
    .order("order");
  if (error) throw error;
  return data.map((p) => ({ ...p, showPrice: p.show_price }));
}
```

Tabelas sugeridas: `categories (id, name, order)`, `products (id, name, category, description, price, show_price, image, available, featured, badge, order, whatsapp_message)` e `variants (id, product_id, name, image, order)`. As fotos podem ir para o Supabase Storage. O catálogo já trata carregamento e erro, então nenhum componente precisa mudar.

## Estrutura

```
src/
├── config/store.js          dados da loja (WhatsApp, Instagram, mensagens)
├── data/                    produtos, categorias e textos
├── services/catalog.js      busca, filtro e destaques (ponto de troca para banco)
├── lib/                     WhatsApp, formatação de preço, fotos do Drive
├── context/                 catálogo, sacola e janela de produto
├── hooks/                   animação de entrada e comportamento de janelas
├── components/              uma pasta por seção
└── styles/                  design system (tokens) e base
```
