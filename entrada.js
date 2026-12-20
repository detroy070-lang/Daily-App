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
      '<div class="e-luz" aria-hidden="true"><i class="e-l1"></i><i class="e-l2"></i></div>' +
      '<div class="e-gota" aria-hidden="true"><span class="e-rayos"></span><svg viewBox="0 0 120 160" width="132" height="176">' +
        '<defs><clipPath id="eGotaClip"><path d="M60 6C60 6 14 64 14 100a46 46 0 0 0 92 0C106 64 60 6 60 6Z"/></clipPath>' +
        '<radialGradient id="eCuerpo" cx=".42" cy=".6" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".7" stop-color="#9fdad9" stop-opacity=".06"/><stop offset="1" stop-color="#d9f6f3" stop-opacity=".22"/></radialGradient>' +
        '<linearGradient id="eBorde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eafcf9" stop-opacity=".9"/><stop offset=".6" stop-color="#bfe9e7" stop-opacity=".55"/><stop offset="1" stop-color="#e9fbf8" stop-opacity=".75"/></linearGradient>' +
        '<linearGradient id="eAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4f6f1" stop-opacity=".9"/><stop offset=".18" stop-color="#a4e2df" stop-opacity=".72"/><stop offset="1" stop-color="#5fb0ba" stop-opacity=".7"/></linearGradient>' +
        '<radialGradient id="eOro" cx=".5" cy=".62" r=".55"><stop offset="0" stop-color="#ffe7b8" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf8a" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>' +
        '<filter id="eSuave" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>' +
        '<path d="M60 6C60 6 14 64 14 100a46 46 0 0 0 92 0C106 64 60 6 60 6Z" fill="url(#eCuerpo)"/>' +
        '<g clip-path="url(#eGotaClip)"><g class="e-nivel"><g class="e-vaiven">' +
          '<path class="e-ola-b" fill="#7cc9cc" fill-opacity=".45" d="M-120 9 C-100 2 -80 4 -60 9 C-40 15 -20 15 0 9 C20 2 40 4 60 9 C80 15 100 15 120 9 C140 2 160 4 180 9 C200 15 220 15 240 9 V220 H-120Z"/>' +
          '<g class="e-ola"><path fill="url(#eAgua)" d="M-120 12 C-105 5 -90 5 -60 12 C-45 19 -30 19 0 12 C15 5 30 5 60 12 C75 19 90 19 120 12 C135 5 150 5 180 12 C195 19 210 19 240 12 V220 H-120Z"/><path fill="none" stroke="#f2fffd" stroke-opacity=".85" stroke-width="1.6" d="M-120 12 C-105 5 -90 5 -60 12 C-45 19 -30 19 0 12 C15 5 30 5 60 12 C75 19 90 19 120 12 C135 5 150 5 180 12 C195 19 210 19 240 12"/></g>' +
          '<ellipse cx="60" cy="13" rx="50" ry="4.5" fill="#e6fbf8" fill-opacity=".22" filter="url(#eSuave)"/>' +
        '</g></g><rect class="e-oro" x="0" y="0" width="120" height="160" fill="url(#eOro)"/></g>' +
        '<path d="M60 6C60 6 14 64 14 100a46 46 0 0 0 92 0C106 64 60 6 60 6Z" fill="none" stroke="url(#eBorde)" stroke-width="1.6"/>' +
        '<path d="M28 116a34 34 0 0 0 64 0" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.2" stroke-linecap="round" filter="url(#eSuave)"/>' +
        '<ellipse cx="42" cy="86" rx="5.5" ry="15" fill="#fff" fill-opacity=".32" transform="rotate(18 42 86)" filter="url(#eSuave)"/>' +
        '<ellipse cx="55" cy="30" rx="2" ry="6" fill="#fff" fill-opacity=".35" transform="rotate(25 55 30)"/>' +
      '</svg><span class="e-brillo"></span>' + Array.from({ length: 10 }, (_, i) => '<i class="e-chispa" style="--a:' + (i * 36) + 'deg;--d:' + (60 + (i % 3) * 16) + 'px;--t:' + (i % 4) * 0.06 + 's"></i>').join('') + '</div>' +
      '<p class="e-frase"></p><p class="e-autor"></p>';
    const [fr, autor] = String(tx).split('|');
    el.querySelector('.e-frase').textContent = fr; el.dataset.frase = tx;
    if (autor) el.querySelector('.e-autor').textContent = autor; else el.querySelector('.e-autor').remove();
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
