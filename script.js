/* Puntitos para los carruseles (solo se ven en mobile) */
document.querySelectorAll('.o-content-grid').forEach((grid) => {
  const items = [...grid.children];
  if (items.length < 2) return;

  const nav = document.createElement('div');
  nav.className = 'carrusel__puntos';
  nav.setAttribute('role', 'group');
  nav.setAttribute('aria-label', 'Navegación: ' + (grid.getAttribute('aria-label') || 'carrusel'));

  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');

  const dots = items.map((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'carrusel__punto';
    b.setAttribute('aria-label', `Ir al elemento ${i + 1} de ${items.length}`);
    b.addEventListener('click', () => {
      grid.scrollTo({
        left: item.offsetLeft - (grid.clientWidth - item.offsetWidth) / 2,
        behavior: reducir.matches ? 'auto' : 'smooth',
      });
    });
    nav.append(b);
    return b;
  });
  grid.after(nav);

  const actualizar = () => {
    const centro = grid.scrollLeft + grid.clientWidth / 2;
    let activo = 0, minimo = Infinity;
    items.forEach((it, i) => {
      const d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - centro);
      if (d < minimo) { minimo = d; activo = i; }
    });
    dots.forEach((d, i) => d.setAttribute('aria-current', i === activo ? 'true' : 'false'));
  };

  grid.addEventListener('scroll', () => requestAnimationFrame(actualizar), { passive: true });
  window.addEventListener('resize', actualizar);
  actualizar();
});

/* Historias de amor: cambia solo la foto */
const imagenHistoria = document.querySelector('.historia__imagen');
if (imagenHistoria) {
  const fotos = [
    { src: 'img/historias/historia-1.png', alt: 'Gato negro rescatado, ya en su nuevo hogar' },
    { src: 'img/historias/historia-2.png', alt: 'Descripción de la foto 2' },
  
  ];
  let actual = 0;
  const mostrar = (i) => {
    actual = (i + fotos.length) % fotos.length;
    imagenHistoria.src = fotos[actual].src;
    imagenHistoria.alt = fotos[actual].alt;
  };
  document.querySelector('[data-foto="anterior"]').addEventListener('click', () => mostrar(actual - 1));
  document.querySelector('[data-foto="siguiente"]').addEventListener('click', () => mostrar(actual + 1));
}

/* Formulario de contacto: abre WhatsApp con el mensaje armado */
const formContacto = document.querySelector('#form-contacto');
if (formContacto) {
  const NUMERO = '5493415698354'; // WhatsApp del hogar, con código de país
  formContacto.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = new FormData(formContacto);
    const texto = `Hola! Soy ${datos.get('nombre')} (${datos.get('email')}).\n${datos.get('mensaje')}`;
    window.open(`https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    formContacto.reset();
  });
}
