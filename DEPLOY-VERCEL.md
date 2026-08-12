# Publicar o portal na Vercel via GitHub

O código já está preparado (`vercel.json`). Falta só o repositório no GitHub e o import na Vercel.

## 1. Criar o repositório no GitHub

1. Acesse [github.com/new](https://github.com/new).
2. Nome sugerido: `semec-abaetetuba`.
3. Deixe **público** (para o plano gratuito da Vercel sem complicação) ou privado, se sua conta Vercel permitir.
4. **Não** marque README, .gitignore ou licença — o projeto já tem esses arquivos.
5. Clique em **Create repository**.

## 2. Enviar o código

No VS Code, no terminal, dentro da pasta `semec-abaetetuba`:

```bash
git init
git add .
git commit -m "Protótipo frontend do portal SEMEC Abaetetuba"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/semec-abaetetuba.git
git push -u origin main
```

Troque `SEU-USUARIO` pelo seu usuário do GitHub.

Se o Git pedir login, use um [Personal Access Token](https://github.com/settings/tokens) no lugar da senha, ou autentique pelo GitHub CLI / VS Code.

## 3. Importar na Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) (entre com a mesma conta, de preferência via GitHub).
2. Autorize o acesso à organização/usuário se a Vercel pedir.
3. Clique em **Import** no repositório `semec-abaetetuba`.
4. Confira o formulário:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Não é preciso variável de ambiente neste protótipo.
6. Clique em **Deploy**.

Em cerca de um minuto o site sobe em um endereço do tipo:

`https://semec-abaetetuba.vercel.app`

Teste no ar:

- `https://seu-projeto.vercel.app/`
- `https://seu-projeto.vercel.app/rede-municipal`
- `https://seu-projeto.vercel.app/noticias`
- `https://seu-projeto.vercel.app/contato`

Se essas URLs abrirem direto (sem 404), o rewrite do React Router está ok.

## 4. Próximos deploys

Cada `git push` em `main` publica de novo automaticamente.

```bash
git add .
git commit -m "Ajuste visual"
git push
```

## 5. Domínio próprio (opcional, depois)

Em **Project → Settings → Domains**, adicione por exemplo `educacao.abaetetuba.pa.gov.br` quando a Prefeitura apontar o DNS.

## Problemas comuns

| Sintoma | O que fazer |
| --- | --- |
| 404 ao recarregar `/noticias` | Confirme que o `vercel.json` foi enviado no push. |
| Build quebra no TypeScript | Rode `npm run build` localmente e corrija antes de enviar. |
| Imagens não aparecem | Elas ficam em `public/images/` e devem ir no Git (não estão no `.gitignore`). |
| Pediu login GitHub na Vercel | Use **Continue with GitHub** e libere o repositório. |
