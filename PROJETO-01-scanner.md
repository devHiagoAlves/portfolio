# Projeto 01 — Scanner de Portas em Python

> Objetivo: construir o primeiro card real do portfólio.
> Regra: eu (assistente) não te dou o código pronto. Você pesquisa, testa e monta.

## O que você vai entregar no final

1. Um script `scanner.py` que recebe um IP + lista de portas e diz quais estão abertas.
2. Um teste rodando contra um alvo **seu** (sua máquina, uma VM ou TryHackMe — nunca IP de terceiros).
3. Um repositório no GitHub com README + print do terminal.
4. O card 1 do portfólio atualizado com link real.

## Fase 0 — Ambiente (15 min)

- [ ] Confirme seu Python: `python --version`
- [ ] Crie a pasta do projeto:
```bash
mkdir scanner-portas
cd scanner-portas
```
- [ ] Crie e ative um ambiente virtual (pesquise: "python venv windows"):
  - `python -m venv venv`
  - como ativar no PowerShell?
- [ ] Crie os arquivos vazios: `scanner.py`, `README.md`, `requirements.txt`

**Pesquise:** o que é `venv` e por que usar?

## Fase 1 — Conceitos (pesquisa, sem código ainda)

Responda no seu caderno (1 frase cada):

1. O que é uma porta TCP? Exemplos 22, 80, 443?
2. O que significa "porta aberta" vs "fechada" vs "filtrada"?
3. O que o Nmap faz com `nmap -sV -T4 <ip>`? (você viu isso na imagem do projeto!)
4. O que é `socket` em Python? Pra que serve `socket.connect_ex()`?
5. O que é timeout? Por que um scanner sem timeout trava?

**Onde pesquisar:** docs.python.org (módulo `socket`), `nmap --help`, TryHackMe "Nmap" room.

## Fase 2 — Versão 0.1: 1 porta, 1 IP (código mínimo)

Desafio: faça um script que testa **uma única porta** de um IP.

Pistas (não é o código, é o mapa):
- `import socket`
- crie um objeto socket TCP
- use `settimeout(1)`
- use `connect_ex((ip, porta))` — pesquise o que ele retorna (0 = ?)
- imprima "aberta" ou "fechada"
- feche o socket

Teste contra:
- `127.0.0.1` porta `80` (provável fechada)
- depois suba algo local e teste de novo (pesquise: "python http.server")

**Critério de pronto:** roda `python scanner.py` e imprime o status corretamente.

## Fase 3 — Versão 0.2: várias portas + argumentos

Evolua para:
- [ ] Uma lista de portas: `[21, 22, 80, 443, 3306, 8080]`
- [ ] Um `for` que testa cada uma
- [ ] Aceitar o IP por linha de comando: `python scanner.py 127.0.0.1`
  - Pesquise: `sys.argv` — o que é `sys.argv[0]`? e `[1]`?
- [ ] Medir o tempo: pesquise `time.time()`

**Critério de pronto:** `python scanner.py 127.0.0.1` lista as 6 portas com status.

## Fase 4 — Versão 1.0: banner grabbing + organização

- [ ] Quando a porta estiver aberta, tente ler o "banner" (primeiros bytes que o serviço manda). Pesquise: `socket.recv(1024)` + `send(b'HEAD / HTTP/1.0\r\n\r\n')`
- [ ] Organize em funções:
  - `scan_porta(ip, porta)` → retorna True/False
  - `scan_alvo(ip, portas)` → loop principal
- [ ] Trate erros: IP inválido, Ctrl+C (`KeyboardInterrupt`). Pesquise `try/except`.
- [ ] Adicione `--help` simples: se não passar IP, imprima como usar.

## Fase 5 — Ética + GitHub (obrigatório pra portfólio)

- [ ] Escreva no topo do `scanner.py` um comentário: "Uso autorizado apenas em redes próprias/labs. Não escaneie terceiros sem permissão."
- [ ] Crie o README com:
  - o que faz
  - como usar (comando exato)
  - exemplo de saída real (cole seu terminal)
  - aviso ético
  - tecnologias: Python, sockets
- [ ] Suba pro GitHub:
```bash
git init
git add .
git commit -m "scanner de portas v1"
git branch -M main
git remote add origin SEU_LINK
git push -u origin main
```

## Fase 6 — Liga no portfólio

- [ ] No `portfolio/index.html`, card 1:
  - descrição com suas palavras
  - tags que você usou de verdade
  - link `https://github.com/devhiagoalves/scanner-portas`
- [ ] Sincronize pro `docs/` (comando que te passei) e push.

## Checklist final (se marcar tudo, tá 10)

- [ ] Roda sem erro em IP local
- [ ] Aceita IP por argumento
- [ ] Mostra abertas/fechadas + tempo total
- [ ] Tem banner grabbing básico
- [ ] README com exemplo real + aviso ético
- [ ] No GitHub público
- [ ] Card do portfólio linkado

## Se travar

1. Cole o erro exato no Google (em inglês funciona melhor).
2. Leia o traceback de baixo pra cima: a última linha diz o erro real.
3. Me chame com: o comando que rodou + o erro + o que já tentou.

Boa caçada. Quando terminar a Fase 2, me mostra a saída do seu terminal.
