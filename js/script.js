function checar() {
    let senha = document.getElementById("campoSenha").value;
    let texto = "";
    if (senha.length < 8){
        texto = "Fraca: Menos de 8 Caracteres";
    } else {
        texto = "Ok: 8 ou mais";
    }
    document.getElementById("resultado").textContent = texto;
}

// Galeria de certificados - clique para ampliar
const fotos = document.querySelectorAll('.galeria img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const fechar = document.getElementById('fechar');

fotos.forEach((foto) => {
  foto.addEventListener('click', () => {
    lightboxImg.src = foto.src;
    lightbox.classList.add('aberto');
  });
});

fechar.addEventListener('click', () => {
  lightbox.classList.remove('aberto');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('aberto');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    lightbox.classList.remove('aberto');
  }
});

// Terminal - efeito de digitação
(function() {
  const body = document.querySelector('.terminal-body');
  if (!body) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const linhas = Array.from(body.querySelectorAll('p'));
  const comandos = [];
  linhas.forEach((p) => {
    if (p.classList.contains('resposta')) {
      p.style.opacity = '0';
      p.style.transition = 'opacity .3s';
    } else {
      const promptSpan = p.querySelector('.prompt');
      const texto = p.textContent.replace('$', '').trim();
      comandos.push({ p, promptSpan, texto });
      p.childNodes.forEach((n) => {
        if (n !== promptSpan) n.remove();
      });
      const span = document.createElement('span');
      span.className = 'typed';
      p.appendChild(span);
      comandos[comandos.length - 1].alvo = span;
    }
  });

  let iniciado = false;
  function digitar() {
    if (iniciado) return;
    iniciado = true;
    let li = 0, ci = 0;
    function passo() {
      if (li >= comandos.length) return;
      const c = comandos[li];
      if (ci <= c.texto.length) {
        c.alvo.textContent = c.texto.slice(0, ci);
        ci++;
        setTimeout(passo, 45 + Math.random() * 60);
      } else {
        // mostra as respostas até o próximo comando
        let n = c.p.nextElementSibling;
        while (n && n.classList.contains('resposta')) {
          n.style.opacity = '1';
          n = n.nextElementSibling;
        }
        li++; ci = 0;
        setTimeout(passo, 400);
      }
    }
    passo();
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        digitar();
        obs.disconnect();
      }
    });
  }, { threshold: 0.3 });
  obs.observe(body);
})();