# ⚡ MÉTODO ACELERADO - Aprender Programação de Verdade (sem virar front-end)

Pesquisa de 2026 (Boot.dev, freeCodeCamp, Active Recall, TCM Security) concorda em 5 pontos.
Adaptei tudo pro seu caso: **foco em ferramentas, portfólio bonito mas sem perder tempo com CSS.**

## 1. Os 5 princípios que funcionam

1. **80/20 - Short input, long output:** 20% vendo, 80% digitando. Ver tutorial parece aprender, mas não fixa.
2. **Build-Retrieve Loop:** aprender 1 coisa (10min) -> prever output -> fechar guia e REFAZER de memória -> quebrar de propósito e consertar
3. **Projetos minúsculos que terminam:** 1 tool de 1 noite > 1 projeto gigante abandonado
4. **Prática distribuída:** 40min 5x/semana > 5h no domingo. Revisar código velho após 1 dia, 3 dias, 7 dias
5. **Debug de propósito + diário de bugs:** todo erro anotado: sintoma / causa / fix

> Tutorial Hell = assistir muito e não conseguir fazer nada sozinho. Antídoto: nunca copie-cole meus códigos. Digite.

## 2. Seu caso especial: NÃO vire front-ender

Você não quer ser front-end. Então vamos fazer assim:

**Portfólio (30% do tempo):** Usar base pronta hacker + personalizar. Não vamos estudar CSS profundo agora. Beleza vem de template, não de teoria.
**Programação real (70% do tempo):** JavaScript + Python focado nos mesmos 5 pilares:
`variáveis, tipos, if/else, loops, funções` -> esses 5 fazem 90% das suas futuras tools.

Ordem para hacker (fonte: TCM Security, Infosec, Detectify):
1. **JS primeiro** - porque roda no seu portfólio estático na Cloudflare (Python não roda em site estático sem backend)
2. **Python depois** - local, no seu PC, para automação (port scanner, brute, OSINT). Mostra código no GitHub, não roda no site.
3. **Redes + HTTP** em paralelo - o que é request, header, cookie, DNS. Essencial pra tools fazerem sentido.

## 3. Como vão ser nossas aulas agora

Cada aula:
- **Missão de 15-30min** com 1 conceito só
- Você **prevê** o que o código faz antes de rodar
- Você **refaz de memória** sem olhar
- Você **modifica 1 coisa** pra quebrar e consertar
- Só então a gente avança

## 4. Regra Cloudflare (importante!)

Cloudflare Pages Free = só site ESTÁTICO (HTML/CSS/JS). Sem servidor, sem banco, sem Python rodando online.
Limites free que importam:
- 500 builds/mês, arquivos até 25MB, banda ilimitada, HTTPS auto
- Precisa de `index.html` na raiz
- 2 jeitos: **Git Integrado (recomendado)** = push no GitHub deploya sozinho | **Drag-drop** = arrasta pasta, rápido mas manual e não dá pra migrar depois

Então: suas 3 tools do portfólio SERÃO 100% JavaScript puro pra rodar na Cloudflare de graça. Python você aprende local e linka o repo.

Próximo: veja `02-DEPLOY-CLOUDFLARE.md`
