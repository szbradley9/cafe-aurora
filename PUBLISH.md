# Publicação — Café Aurora

## Situação

Código fechado, mas a publicação depende de autenticação sua
(conta GitHub e conta Netlify). Nada aqui é feito por token inventado.

## Passo 1 — GitHub (uma vez)

1. Crie a conta em https://github.com/signup (se ainda não criou).
2. Anote o **username** escolhido.
3. Configure o git na máquina:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

> Use o e-mail verificado na conta GitHub, ou o `SEU_USUARIO@users.noreply.github.com`.
> Commits com e-mail errado não são atribuídos ao seu perfil.

4. Crie o repositório **cafe-aurora** em https://github.com/new
   - Público
   - **Sem** README, sem .gitignore, sem licença (o projeto já tem)

## Passo 2 — Enviar o código

Dentro de `projetos/01-cafe-aurora`:

```bash
git init -b main
git add .
git commit -m "feat: landing page responsiva do Café Aurora"
git remote add origin https://github.com/SEU_USUARIO/cafe-aurora.git
git push -u origin main
```

Na primeira vez, o Git Credential Manager abre o navegador para você entrar
na conta. Depois disso o push funciona sozinho.

## Passo 3 — Publicar (Netlify Drop, sem instalar nada)

1. Abra https://app.netlify.com/drop
2. Arraste a pasta `01-cafe-aurora` (ou o arquivo `cafe-aurora-deploy.zip`).
3. Copie a URL gerada (algo como `https://cafe-aurora-xxxx.netlify.app`).
4. Renomeie o site em Site settings → Change site name para `cafe-aurora`.
5. Cole a URL no README, no lugar de `LINK_DO_DEPLOY`.

## Passo 4 — Acabamento no repositório

- About → Description: `Landing page responsiva de cafeteria fictícia — HTML, CSS e JS puro`
- Website: a URL do Netlify
- Topics: `html`, `css`, `javascript`, `responsive`, `landing-page`, `accessibility`
- Fixar (pin) o repositório no perfil

## Checklist final

- [ ] Repositório público no ar
- [ ] Deploy acessível
- [ ] Link do deploy no README
- [ ] Topics e descrição preenchidos
- [ ] Link no perfil/LinkedIn
