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
