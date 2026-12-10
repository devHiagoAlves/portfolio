# 🖥️ VS CODE HACKER SETUP - Personalização em 10min (foco: programar rápido)

Objetivo: VS Code bonito, rápido, que mostra erro na hora e roda seu portfólio com 1 clique.
Não vamos enfeitar à toa. Cada item aqui acelera seu aprendizado.

## PASSO 1 - Instalar tudo de uma vez (2 min)

1. Abra o terminal no VS Code: `Ctrl + '` (aspas simples)
2. Cole isso e dê Enter (instala 9 extensões essenciais):

```powershell
code --install-extension ms-python.python --install-extension ms-python.vscode-pylance --install-extension dbaeumer.vscode-eslint --install-extension esbenp.prettier-vscode --install-extension ritwickdey.LiveServer --install-extension mhutchie.git-graph --install-extension usernamehw.errorlens --install-extension PKief.material-icon-theme --install-extension rangav.vscode-thunder-client
```

O que é cada uma (pra você aprender de verdade):
- `python` + `pylance` = rodar e entender Python (suas tools futuras)
- `eslint` + `prettier` = apontam erro de JS na hora, formatam sozinho
- `LiveServer` = mostra seu `portfolio/index.html` ao vivo, sem precisar dar F5. ESSENCIAL pra Cloudflare (site estático)
- `git-graph` = ver histórico e branches de graça, 100% free (troquei GitLens porque GitLens agora empurra plano Pro pago pra repo privado - não precisamos disso agora)
- `errorlens` = mostra o erro do lado do código (feedback rápido = aprende rápido)
- `material-icon-theme` = ícones bonitos
- `thunder-client` = testar requisições HTTP sem sair do VS Code (base pra hacking web: request, header, cookie)

## PASSO 2 - Tema hacker + fonte (3 min)

1. `Ctrl+K` depois `Ctrl+T` -> escolha tema: **Dark Modern** ou instale **Tokyo Night** / **Dracula** (loja de extensões)
   Recomendo pra você: `Tokyo Night` ou `Dracula` - escuro, neon, combina com portfólio.
2. Ícones: `Ctrl+Shift+P` -> digite `Preferences: File Icon Theme` -> `Material Icon Theme`
3. Fonte com ligaduras (código fica lindo e legível):
   - Baixe e instale: JetBrains Mono (grátis) https://www.jetbrains.com/lp/mono/
   - No VS Code: `Ctrl+,` (config) -> pesquise `font family` -> coloque: `JetBrains Mono, Cascadia Code, Consolas, monospace`
   - Pesquise `font ligatures` -> marque ON
   - `font size`: 15

## PASSO 3 - Config turbinada (3 min)

`Ctrl+Shift+P` -> `Preferences: Open User Settings (JSON)` -> apague tudo e cole isso:

```json
{
  "workbench.colorTheme": "Dracula",
  "workbench.iconTheme": "material-icon-theme",
  "editor.fontFamily": "JetBrains Mono, Cascadia Code, Consolas, monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 15,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.bracketPairColorization.enabled": true,
  "editor.minimap.enabled": false,
  "editor.wordWrap": "on",
  "editor.tabSize": 2,
  "[python]": {
    "editor.tabSize": 4,
    "editor.defaultFormatter": "ms-python.python"
  },
  "files.autoSave": "afterDelay",
  "terminal.integrated.fontSize": 14,
  "liveServer.settings.port": 5500,
  "git.autofetch": true
}
```
Salve `Ctrl+S`. Pronto, já formatou sozinho.

## PASSO 4 - Teste hacker (2 min)

1. Abra a pasta: `File -> Open Folder -> C:\Users\VAIO\Documents\programação\portfolio`
2. Abra `index.html` -> clique com botão direito -> `Open with Live Server`
3. Vai abrir `http://127.0.0.1:5500` - edite o HTML, salve, veja mudar sozinho. É assim que vamos codar até subir pra Cloudflare.

## ATALHOS QUE VÃO TE DEIXAR RÁPIDO (treine 1 por dia)
- `Ctrl + '` = abre/fecha terminal
- `Ctrl + P` = abrir qualquer arquivo digitando nome
- `Alt + ↑/↓` = mover linha
- `Ctrl + D` = selecionar próxima palavra igual (multi-cursor)
- `Ctrl + /` = comentar/descomentar (use MUITO pra testar hipóteses)
- `F8` = pular pro próximo erro

---
✅ MISSÃO: me manda print ou me fala: qual tema escolheu? Live Server abriu? ErroLens mostrou algo?
Próxima missão depois disso: Missão 1 de código (variáveis + if/else virando Checador de Senha).
