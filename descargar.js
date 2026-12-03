// Página de descarga: muestra los pasos según el celular.
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var os = ios ? 'ios' : android ? 'android' : 'desk';
  var tabs = document.querySelectorAll('[data-os]');
  function show(k) {
    ['android', 'ios', 'desk'].forEach(function (s) { document.getElementById(s).hidden = s !== k; });
    for (var i = 0; i < tabs.length; i++) tabs[i].setAttribute('aria-pressed', String(tabs[i].dataset.os === k));
  }
  for (var i = 0; i < tabs.length; i++) tabs[i].addEventListener('click', function (e) { show(e.currentTarget.dataset.os); });
  show(os);
  // Si la app ya está instalada en este celular, mejor abrirla
  if (window.matchMedia && matchMedia('(display-mode: standalone)').matches) location.replace('/');
  // Código QR para computador
  if (os === 'desk' && window.qrcode) {
    try { var q = qrcode(0, 'M'); q.addData('https://dailyapp-murex.vercel.app/descargar'); q.make();
      var img = new Image(); img.alt = 'Código QR'; img.src = q.createDataURL(6, 2); document.getElementById('qr').appendChild(img); } catch (e) {}
  }
  if (ios && /CriOS|FxiOS|EdgiOS|Brave|OPiOS|FBAN|FBAV|Instagram|WhatsApp|Line\/|TikTok|musical_ly/.test(ua)) document.getElementById('notSafari').hidden = false;
  var ci = document.getElementById('copyIos');
  if (ci) ci.addEventListener('click', function () { var u = 'https://dailyapp-murex.vercel.app/descargar';
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { ci.textContent = '¡Copiado! Ahora ábrelo en Safari'; }, function () { ci.textContent = u; }); });
  var c = document.getElementById('copy');
  if (c) c.addEventListener('click', function () {
    var u = 'https://dailyapp-murex.vercel.app/descargar';
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { c.textContent = '¡Copiado!'; }, function () { c.textContent = u; });
  });
})();
