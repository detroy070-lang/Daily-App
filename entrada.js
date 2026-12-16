// Pantalla de entrada (Daily App calmada).
// Al entrar: la frase al azar aparece mientras la gota se llena (2,5 s); al llenarse brilla y pasa sola al inicio.
// Tocar en cualquier parte la salta. Se muestra al abrir la app y al volver después de un rato.
(function () {
  const LLENA = 2500, BRILLO = 2000, SALIDA = 500, VOLVER_MIN = 15, ANTES = 300;
  const KEY = 'da-frases-bolsa';
  let shown = false, el = null, timers = [], hiddenAt = 0;

  // Bolsa sin repetir: baraja todas las frases y saca una por vez; al vaciarse, vuelve a barajar.
  function frase() {
    const F = window.DA_FRASES || []; if (!F.length) return 'Un día a la vez.';
    let b = null; try { b = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!b || b.n !== F.length || !Array.isArray(b.o) || !b.o.length) {
      const o = F.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
      if (b && b.u != null && o.length > 1 && o[o.length - 1] === b.u) [o[0], o[o.length - 1]] = [o[o.length - 1], o[0]];
      b = { n: F.length, o };
    }
    const i = b.o.pop(); b.u = i; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (e) {}
    return F[i] || F[0];
  }

  const quieto = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  function cerrar() {
    if (!el) return; timers.forEach(clearTimeout); timers = [];
    const e = el; el = null; e.classList.add('fuera'); document.documentElement.classList.remove('entrando');
    setTimeout(() => e.remove(), quieto() ? 0 : SALIDA);
  }

  function mostrar() {
    if (el) return;
    const tx = frase();
    el = document.createElement('div'); el.id = 'entrada'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Frase del día'); el.tabIndex = -1;
    if (quieto()) el.classList.add('quieto');
    el.innerHTML =
      '<div class="e-luz" aria-hidden="true"></div>' +
      '<div class="e-gota" aria-hidden="true"><svg viewBox="0 0 120 160" width="120" height="160">' +
        '<defs><clipPath id="eGotaClip"><path d="M60 6C60 6 14 64 14 100a46 46 0 0 0 92 0C106 64 60 6 60 6Z"/></clipPath>' +
        '<linearGradient id="eGotaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE0C9"/><stop offset="1" stop-color="#4FB5C8"/></linearGradient></defs>' +
        '<path d="M60 6C60 6 14 64 14 100a46 46 0 0 0 92 0C106 64 60 6 60 6Z" fill="rgba(255,255,255,.05)" stroke="rgba(234,219,194,.35)" stroke-width="1.5"/>' +
        '<g clip-path="url(#eGotaClip)"><g class="e-nivel"><path class="e-ola" fill="url(#eGotaG)" d="M-120 12 Q-90 2 -60 12 T0 12 T60 12 T120 12 T180 12 T240 12 V200 H-120Z"/></g></g>' +
        '<ellipse cx="44" cy="92" rx="6" ry="14" fill="rgba(255,255,255,.22)"/>' +
      '</svg><span class="e-brillo"></span>' + Array.from({ length: 10 }, (_, i) => '<i class="e-chispa" style="--a:' + (i * 36) + 'deg;--d:' + (54 + (i % 3) * 14) + 'px;--t:' + (i % 4) * 0.06 + 's"></i>').join('') + '</div>' +
      '<p class="e-frase"></p>' +
      '<div class="e-pie"><div class="e-barra"><i></i></div><span>Toca para entrar</span></div>';
    el.querySelector('.e-frase').textContent = tx;
    el.addEventListener('click', cerrar);
    el.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cerrar(); } });
    document.documentElement.classList.add('entrando');
    document.body.appendChild(el);
    try { el.focus({ preventScroll: true }); } catch (e) {}
    const llena = quieto() ? 0 : LLENA;
    timers.push(setTimeout(() => { if (el) el.classList.add('con-frase'); }, quieto() ? 0 : ANTES));
    timers.push(setTimeout(() => { if (el) el.classList.add('llena'); }, llena));
    timers.push(setTimeout(cerrar, llena + BRILLO + (quieto() ? 2500 : 0)));
  }

  // Se llama al entrar con sesión (sd-cloud) o cuando la app ya cargó; solo una vez por apertura.
  window.DA_ENTRADA = function () { if (shown) return; shown = true; mostrar(); };
  window.DA_ENTRADA_CERRAR = cerrar;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); return; }
    if (shown && hiddenAt && Date.now() - hiddenAt >= VOLVER_MIN * 60000 && !document.getElementById('gate')) mostrar();
    hiddenAt = 0;
  });

  if (window.DA_SESION_OK) window.DA_ENTRADA();
})();
