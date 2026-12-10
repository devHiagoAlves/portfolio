# Portfólio | Hiago Alves

Portfólio pessoal focado em **Segurança Ofensiva & Desenvolvimento**.
Documentando testes de intrusão, scripts de automação e laboratórios práticos de cibersegurança.

## Como rodar

Só abrir o `index.html` no navegador. Sem build, sem dependência.

```bash
# ou com servidor local
npx serve .
```

## Estrutura

```
portfolio/
├── index.html          # página principal
├── css/
│   └── style.css       # estilos (variáveis em :root)
├── js/
│   └── script.js       # galeria / lightbox
├── assets/
│   └── img/            # fotos e certificados
│       ├── hiago_perfil.png
│       ├── cert1.jpg
│       ├── cert2.jpg
│       └── cert3.jpg
├── backup/             # arquivos antigos (ignorado no git)
└── README.md
```

## Adicionar certificado novo

1. Coloque a imagem em `assets/img/` (ex: `cert4.jpg`)
2. No `index.html`, dentro de `.galeria`, adicione:
```html
<img src="assets/img/cert4.jpg" alt="Descrição do certificado">
```
O clique para ampliar já funciona sozinho.

## Cores

Definidas em `:root` no `css/style.css`:
- `--fundo` — blocos
- `--fundo-pagina` — fundo da página
- `--titulo` — destaques
- `--texto` — texto
