# 🚀 DEPLOY GRÁTIS NA CLOUDFLARE PAGES - Passo a Passo

Você escolheu certo: Cloudflare Pages Free é melhor que GitHub Pages para portfólio (banda ilimitada, CDN global, HTTPS auto, protege de DDoS).

## DECISÃO: Use Git Integrado desde o dia 1

Não use drag-drop. Drag-drop parece fácil mas toda atualização é manual e depois não dá pra migrar pra Git.
Git = push e tá no ar + preview link por branch.

## CHECKLIST (fazer uma vez)

### 1. Preparar projeto (2 min)
Sua pasta já está quase pronta. Precisa estar assim:
```
programação/portfolio/
  index.html  <- na raiz, obrigatório
  style.css   <- vamos criar aula 2
  script.js   <- vamos criar aula 3
```
Nada de build. Site puro = Build command vazio, output = `/`.

### 2. Subir no GitHub (5 min)
```bash
cd "C:\Users\VAIO\Documents\programação\portfolio"
git init
git add index.html
git commit -m "feat: portfolio v1"
# Crie repo `meu-portfolio` no github.com/new (Public, sem README)
git remote add origin https://github.com/SEU-USUARIO/meu-portfolio.git
git branch -M main
git push -u origin main
```

### 3. Conectar Cloudflare (5 min)
1. Criar conta free em dash.cloudflare.com (só email, sem cartão)
2. Workers & Pages -> Create application -> Pages -> Connect to Git
3. Autorizar GitHub -> escolher `meu-portfolio` -> Begin setup
4. Config:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: (deixar VAZIO - ou `exit 0`)
   - Build output directory: `/` ou `./` (onde está index.html)
5. Save and Deploy -> ganha URL `seu-projeto.pages.dev` em segundos

Atualizar = só dar `git push`. Cada push redeploya. Branch diferente gera preview URL sem mexer na produção.

### 4. Domínio próprio depois (opcional, ~R$50/ano)
Compra em Cloudflare Registrar (preço de custo) ou Namecheap. Aponta nameservers pra Cloudflare se for domínio raiz. Subdomínio pode ser só CNAME.

## O QUE NÃO DÁ PRA FAZER NO FREE ESTÁTICO
- Rodar Python online, login com banco, enviar email pelo servidor
- Solução: tools em JS puro (vamos fazer isso) + código Python linkado no GitHub como prova de skill

---
**Sua missão agora:** não fazer deploy ainda. Primeiro terminar Aula 1 (personalizar index.html). Deploy faremos na Aula 4 com site bonito. Mas já crie conta Cloudflare + GitHub se não tem.
