# HELENA'S SON — React + Vite

Landing page institucional da banda e páginas individuais para cada álbum.

## Requisitos
- Node.js 20+
- npm

## Instalação
```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite (normalmente http://localhost:5173).

## Build de produção
```bash
npm run build
npm run preview
```

## Rotas
- `/` — página institucional da banda
- `/albums/plastic-grace` — página individual de Plastic Grace
- `/albums/album-two`, `/albums/album-three`, `/albums/album-four` — páginas reservadas aos outros três lançamentos

## Como cadastrar os outros álbuns
Edite `src/data/albums.js`. Cada álbum é um objeto no array `albums`, com `slug`, `title`, `year`, `cover`, `description` e, quando aplicável, `tracks`, `credits` e links de streaming. Os três registros provisórios já estão criados.

## Como editar integrantes
Edite `src/data/members.js`. Os nomes estão provisórios porque os nomes/funções individuais não foram informados nesta etapa.

## Imagens
- `public/images/band/helena-son-band.webp`: retrato de grupo criado a partir da direção visual solicitada.
- `public/images/albums/plastic-grace-cover.webp`: arte de fundo sci-fi para a página do álbum. Pode ser substituída pela capa oficial final.
