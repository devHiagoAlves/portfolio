// 🤖 MENTOR BOT v3 - Modo Super Simples
// Roda: node mentor-bot/mentor.js

const fs = require('fs');
const path = require('path');

const ALVO = path.join(__dirname, '..', 'portfolio', 'index.html');

console.log('🤖 BOT simples online!');
console.log('👁️  Olhando: ' + ALVO + '\n');

function analisar() {
  if (!fs.existsSync(ALVO)) {
    console.log('❌ Não achei o arquivo portfolio/index.html');
    return;
  }
  const code = fs.readFileSync(ALVO, 'utf8');

  console.log('\n' + '='.repeat(55));

  // Só 1 missão agora!
  if (code.includes('[ESCREVA SOBRE VOCE AQUI]')) {
    console.log('🎯 MISSÃO ÚNICA: trocar a frase entre [ ]');
    console.log('');
    console.log('📍 ONDE: abra portfolio/index.html, última linha com <p>');
    console.log('   Você vai ver: <p>[ESCREVA SOBRE VOCE AQUI]</p>');
    console.log('');
    console.log('✏️  O QUE FAZER:');
    console.log('   1. Apague só o que está DENTRO do <p> </p>');
    console.log('   2. Escreva 1 frase sua. Exemplo:');
    console.log('      <p>Sou Hiago, comecei agora e quero criar ferramentas hacker.</p>');
    console.log('');
    console.log('📚 O QUE É <p>? É parágrafo = texto normal.');
    console.log('   <p> = abre texto | </p> = fecha texto');
    console.log('   NÃO apague o <p> e </p>, só o texto do meio.');
    console.log('');
    console.log('✅ Depois aperta Ctrl+S que eu comemoro aqui.');
  } else {
    console.log('🏆 BOA HIAGO! Você fez sua primeira edição de verdade!');
    const match = code.match(/<p>(.*?)<\/p>/s);
    if (match) console.log('   Seu texto agora é: "' + match[1].trim().slice(0, 100) + '"');
    console.log('');
    console.log('👉 Me avisa aqui no chat que eu te mostro o próximo passo (adicionar contato).');
    console.log('   E abre o Live Server pra ver seu nome + sua frase no navegador!');
  }
  console.log('='.repeat(55) + '\n');
}

analisar();
fs.watchFile(ALVO, { interval: 600 }, () => analisar());
