# Portal da SEMEC — Abaetetuba

Protótipo **somente frontend** do portal institucional da Secretaria Municipal de Educação de Abaetetuba (PA).

O objetivo desta versão é validar identidade visual, navegação, responsividade e organização do código. Não há backend, autenticação, banco de dados nem envio real de formulários.

---

## Como executar

Requisitos: Node.js 20+ e npm.

```bash
cd semec-abaetetuba
npm install
npm run dev
```

O Vite sobe em `http://localhost:5173`.

## Publicar na Vercel

O projeto já inclui `vercel.json` (build Vite + fallback das rotas do React Router).

### Opção A — CLI (mais rápida)

1. Crie uma conta em [vercel.com](https://vercel.com/signup).
2. No terminal, dentro da pasta do projeto:

```bash
npx vercel login
npx vercel          # preview
npx vercel --prod   # produção
```

Na primeira vez, aceite o projeto (`semec-abaetetuba`), Framework Preset `Vite` e Output `dist`.

### Opção B — GitHub + dashboard

1. Envie o repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. Framework: Vite · Build: `npm run build` · Output: `dist`.
4. Deploy. Cada push em `main` publica de novo.

Rotas como `/noticias` e `/rede-municipal` funcionam em produção graças ao rewrite do `vercel.json`.

Outros comandos:

```bash
npm run build     # typecheck + build de produção
npm run preview   # serve o build
npm run lint      # oxlint
```

---

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- Lucide React
- react-helmet-async (títulos e meta descriptions)

Nenhuma chamada de rede é feita em tempo de execução, além das fontes do Google Fonts.

---

## Estrutura

```
src/
  components/     # UI, layout, cards e seções da home
  data/           # MOCK — substituir por API no futuro
  hooks/
  lib/
  pages/
  services/       # camada estável (assinaturas) sobre os mocks
  types/
public/images/    # imagens ilustrativas do protótipo
```

### Onde estão os dados mockados

| Conteúdo        | Arquivo                         |
| --------------- | ------------------------------- |
| Notícias        | `src/data/news.ts`              |
| Escolas         | `src/data/schools.ts`           |
| Documentos      | `src/data/documents.ts`         |
| Serviços        | `src/data/services.ts`          |
| Eventos         | `src/data/events.ts`            |
| Programas       | `src/data/programs.ts`          |
| Indicadores     | `src/data/indicators.ts`        |
| Transparência   | `src/data/transparency.ts`      |
| Institucional   | `src/data/institutional.ts`     |
| Contatos/site   | `src/data/site.ts`              |

A leitura desses arquivos passa por `src/services/catalog.ts`. Quando existir backend, troque **apenas as implementações desse arquivo** por `fetch('/api/...')`, mantendo as assinaturas.

**Nenhum número, autoridade, telefone, e-mail, endereço ou valor financeiro deste protótipo é oficial.** Placeholders aparecem como `[dado a ser inserido]` ou com o selo “Dados demonstrativos”.

---

## Rotas

| Rota                    | Página              |
| ----------------------- | ------------------- |
| `/`                     | Início              |
| `/institucional`        | A SEMEC             |
| `/rede-municipal`       | Lista de escolas    |
| `/escolas/:id`          | Ficha da escola     |
| `/servicos`             | Catálogo            |
| `/servicos/:slug`       | Detalhe do serviço  |
| `/noticias`             | Lista               |
| `/noticias/:id`         | Matéria             |
| `/documentos`           | Acervo              |
| `/documentos/:id`       | Ficha do documento  |
| `/transparencia`        | Painel mock         |
| `/contato`              | Formulário visual   |
| `/busca`                | Busca local         |

A busca (ícone no header ou `Ctrl/Cmd + K`) pesquisa notícias, documentos, escolas e serviços nos mocks.

---

## Como adicionar uma página

1. Crie o componente em `src/pages/NomePage.tsx`.
2. Use `Seo`, `PageHero` e, se fizer sentido, `MockBanner`.
3. Declare a rota em `src/App.tsx`.
4. Inclua o link no `navItems` de `src/data/site.ts` ou no rodapé, se for navegação principal.

## Como adicionar um componente

1. UI genérica → `src/components/ui`.
2. Domínio (notícia, escola, documento) → pasta correspondente.
3. Prefira receber dados tipados de `src/types` em vez de buscar mock dentro do componente.

## Identidade visual

- Azul-rio (`navy` / `river`) como cor institucional
- Verde-água (`tide`) e ouro do miriti (`miriti`) como acentos amazônicos
- Tipografia Source Serif 4 + Source Sans 3
- Controles de tamanho de texto e alto contraste na barra superior

---

## Evolução prevista (fora deste escopo)

Frontend → API → backend → banco → autenticação → painel administrativo.

Não implemente essas camadas neste repositório até a validação visual deste protótipo.
