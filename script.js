// ===== Figuras SVG para el fondo =====
const SHURIKEN = `
<svg viewBox="0 0 100 100"><g fill="#c9d1e8">
  <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z"/>
</g><circle cx="50" cy="50" r="8" fill="#141a33"/></svg>`;

const KUNAI = `
<svg viewBox="0 0 40 120">
  <path d="M20 0 L32 40 L20 50 L8 40 Z" fill="#c9d1e8"/>
  <rect x="16" y="50" width="8" height="45" fill="#ff7a00"/>
  <circle cx="20" cy="105" r="10" fill="none" stroke="#c9d1e8" stroke-width="4"/>
</svg>`;

const fondo = document.getElementById('fondo');

function crearFlotante() {
  const esShuriken = Math.random() < 0.65;
  const el = document.createElement('div');
  el.className = 'flotante ' + (esShuriken ? 'shuriken' : 'kunai');
  el.innerHTML = esShuriken ? SHURIKEN : KUNAI;

  const tam = esShuriken ? 20 + Math.random() * 30 : 14 + Math.random() * 12;
  el.style.width = tam + 'px';
  el.style.height = (esShuriken ? tam : tam * 3) + 'px';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = 10 + Math.random() * 12 + 's';
  el.style.animationDelay = -Math.random() * 20 + 's';
  fondo.appendChild(el);
}
for (let i = 0; i < 22; i++) crearFlotante();

// ===== Globos de neón =====
const globos = document.getElementById('globos');
const COLORES_GLOBO = ['#ff7a00', '#ffa53d', '#3d7bff', '#6fa0ff'];
const SIMBOLOS = ['忍', '🍥', '★', '忍', ''];
const azar = lista => lista[Math.floor(Math.random() * lista.length)];

function crearGlobo(retraso = 0) {
  const g = document.createElement('div');
  g.className = 'globo';
  g.style.color = azar(COLORES_GLOBO);
  g.style.width = 34 + Math.random() * 30 + 'px';
  g.style.left = Math.random() * 92 + 'vw';
  g.style.animationDuration = 5 + Math.random() * 5 + 's';
  g.style.animationDelay = retraso + 's';
  g.innerHTML = `
    <svg viewBox="0 0 60 130">
      <ellipse cx="30" cy="35" rx="27" ry="33"/>
      <path d="M30 68l-5 8h10z M30 76q-12 14 0 26t0 26"/>
      <text x="30" y="45" text-anchor="middle" font-size="28"
            fill="currentColor" stroke="none">${azar(SIMBOLOS)}</text>
    </svg>`;
  g.addEventListener('animationend', e => { if (e.target === g) g.remove(); });
  globos.appendChild(g);
}

// Al abrir la página sube una gran tanda...
for (let i = 0; i < 35; i++) crearGlobo(Math.random() * 3);
// ...y luego siguen saliendo más
setInterval(() => { if (!document.hidden) crearGlobo(); }, 450);

// ===== Confeti temático =====
const EMOJIS = ['🍥', '🍜', '⭐', '🧡', '🍃', '✨'];
function lanzarConfeti(cantidad = 45) {
  for (let i = 0; i < cantidad; i++) {
    const c = document.createElement('span');
    c.className = 'confeti';
    c.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.fontSize = 16 + Math.random() * 22 + 'px';
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

// ===== Cambiar de escena =====
function irA(id) {
  document.querySelectorAll('.escena').forEach(e => e.classList.remove('activa'));
  document.getElementById(id).classList.add('activa');
  window.scrollTo(0, 0);
}

// ===== 1. Abrir el regalo =====
const regalo = document.getElementById('regalo');
const papel = document.getElementById('papel');
const btnMas = document.getElementById('btn-mas');

regalo.addEventListener('click', () => {
  if (regalo.classList.contains('abierto')) return;
  regalo.classList.add('abierto');
  lanzarConfeti();

  setTimeout(() => {
    irA('escena-carta');
    // pequeño retraso para que se vea cómo se desenrolla
    setTimeout(() => {
      papel.classList.add('desenrollado');
      setTimeout(revisarFinal, 1500);
    }, 100);
  }, 1000);
});

// ===== 2. Mostrar el botón cuando termine de leer =====
function revisarFinal() {
  const llegoAlFinal = papel.scrollTop + papel.clientHeight >= papel.scrollHeight - 20;
  if (llegoAlFinal) btnMas.classList.add('boton-visible');
}
papel.addEventListener('scroll', revisarFinal);

btnMas.addEventListener('click', () => {
  irA('escena-dibujo');
  lanzarConfeti(60);
});

// ===== 3. Volver a la carta =====
document.getElementById('btn-volver').addEventListener('click', () => {
  irA('escena-carta');
});

// ===== Música de fondo =====
// El navegador no deja sonar audio hasta que la persona toque la página,
// así que se intenta al abrir y, si la bloquea, arranca con el primer toque.
const musica = document.getElementById('musica');
const EVENTOS_MUSICA = ['click', 'touchend', 'keydown'];

function iniciarMusica() {
  musica.play()
    .then(() => EVENTOS_MUSICA.forEach(ev => document.removeEventListener(ev, iniciarMusica, true)))
    .catch(() => {}); // bloqueada: se reintenta en el siguiente toque
}
EVENTOS_MUSICA.forEach(ev => document.addEventListener(ev, iniciarMusica, true));
iniciarMusica();
