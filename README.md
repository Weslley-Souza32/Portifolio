# Portifolio

Portifolio profissional desenvolvido com Next.js, React, TypeScript e Tailwind CSS.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## Funcionalidades atuais

- Hero com foto e stacks orbitando
- Header fixo
- Suporte a PT/EN
- Secoes sobre mim, tecnologias, trajetoria, projetos, GitHub, contato e footer
- SEO basico com metadata, favicon, manifest, robots e sitemap
- Integracao com GitHub via rota server-side
- Paginacao de repositorios em lotes de 6

## Variaveis de ambiente

Crie um arquivo `.env.local` com base em `.env.example`.

| Variavel | Obrigatoria | Uso |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sim | URL publica usada em metadata, sitemap e robots |
| `GITHUB_USERNAME` | Nao | Username do GitHub exibido e consultado pela API |
| `GITHUB_TOKEN` | Nao, mas recomendado | Token para evitar rate limit da API publica do GitHub |

## Rodando localmente

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run typecheck
npm run build
npm run start
```

## GitHub

Checklist antes do primeiro push:

1. Confirmar que `.env.local` nao sera versionado.
2. Confirmar que `node_modules`, `.next` e `.vercel` nao serao versionados.
3. Criar o repositorio remoto no GitHub.
4. Adicionar o remote e enviar a branch principal.

Exemplo:

```bash
git add .
git commit -m "chore: prepare portfolio for deploy"
git branch -M main
git remote add origin https://github.com/<seu-usuario>/<seu-repo>.git
git push -u origin main
```

## Deploy na Vercel

1. Importar o repositorio no painel da Vercel.
2. Framework preset: `Next.js`.
3. Build command: `npm run build`.
4. Output directory: deixar padrao da Vercel.
5. Configurar as variaveis de ambiente:
   - `NEXT_PUBLIC_SITE_URL`
   - `GITHUB_USERNAME`
   - `GITHUB_TOKEN` se quiser evitar limite baixo da API
6. Fazer o primeiro deploy.

## Observacao importante sobre build local

O projeto passou em `npm run typecheck`, mas o `npm run build` nesta maquina falhou com:

```text
Error: EISDIR: illegal operation on a directory, readlink 'D:\projetos_visual_studio_code\Portifolio\src\app\api\github\repositories\route.ts'
```

Esse erro corresponde a um problema conhecido do Next.js 15.2.4 no Windows quando o projeto esta em uma unidade com sistema de arquivos inadequado para o processo de build. Fonte primaria:

- [Discussao oficial no repositorio do Next.js](https://github.com/vercel/next.js/discussions/77912)

Se a unidade `D:` estiver em `exFAT` ou outro formato sem o comportamento esperado de links/symlinks, a recomendacao pratica e mover o projeto para uma unidade `NTFS` antes de validar o build local. O deploy na Vercel continua sendo viavel porque o build la roda em Linux.
