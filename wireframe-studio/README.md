# Wireframe Studio

Editor de wireframes de sites que roda 100% no navegador — sem instalação, sem build, sem internet.

## Como abrir

Dê **duplo clique em `index.html`** (Chrome, Edge ou Firefox). Pronto.

## O que dá para fazer

- **Montar páginas** arrastando blocos da paleta: navbar, hero, seção, footer, sidebar, título, parágrafo, botão, imagem, vídeo, ícone, avatar, lista, card, grade de cards, campo, textarea, select, checkbox, formulário, tabela, gráfico e mapa.
- **Mover e redimensionar** com o mouse; as alças ficam nas bordas do bloco selecionado.
- **Ajustar tudo** no painel da direita: posição, tamanho, fundo, borda, raio, opacidade, texto, fonte, peso, cor e alinhamento.
- **Camadas**: selecionar, ocultar, travar, reordenar arrastando e trazer para frente/trás.
- **Tamanhos de tela**: Desktop (1280), Tablet (820) e Mobile (390). Os blocos se adaptam em telas estreitas.
- **Grade e snap** de 8px (segure `Alt` durante o arraste para soltar o snap).
- **Desfazer/refazer** com histórico, zoom com `Ctrl` + roda do mouse.
- **Salvamento automático** no navegador (localStorage). Em alguns navegadores o armazenamento local de arquivos `file://` pode ser limpo ao fechar; para guardar de verdade use **Baixar ▸ JSON** e depois **Importar JSON**.
- **Exportar**:
  - **PNG** — imagem em 2× para apresentações.
  - **HTML** — página estática autocontida, com o mesmo CSS dos blocos.
  - **JSON** — para reabrir e continuar depois (menu *Baixar ▸ Importar JSON*).

## Atalhos

| Ação | Atalho |
| --- | --- |
| Desfazer / refazer | `Ctrl+Z` / `Ctrl+Shift+Z` |
| Duplicar bloco | `Ctrl+D` |
| Remover bloco | `Del` |
| Mover 1px | `Shift` + setas |
| Mover pelo grid | setas |
| Desselecionar | `Esc` |
| Zoom | `Ctrl` + roda do mouse |

## Arquivos

```
wireframe-studio/
├─ index.html    → estrutura da tela e CSS dos blocos (também usado no export HTML)
├─ styles.css    → aparência do editor
├─ render.js     → tipos de bloco, markup interno e desenho do PNG
├─ app.js        → estado, canvas, seleção, arraste, camadas e histórico
└─ app2.js       → painel de propriedades, exportações e inicialização
```

## Ideias de uso

1. Esboce a landing page inteira em minutos e exporte PNG para o cliente aprovar.
2. Exporte HTML e use como base de um protótipo navegável.
3. Crie um wireframe mobile separado trocando o tamanho da página.

> Dica: o botão **Carregar exemplo** recria a página de demonstração. **Novo wireframe** começa do zero.
