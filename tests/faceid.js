// Face ID (passkeys): primero el botón de Face ID, contraseña de respaldo,
// ofrecerlo una vez después de entrar con contraseña, y entrar con la cara la vez siguiente.
const { open, BE, sleep } = require('./harness.js');
(async () => {
  const out = {};
  // Celular sin Face ID: la pantalla queda igual que antes.
  const N = await open('sinpk'); out.sinPkSinBoton = !N.$('#gatePk') && !!N.$('#gateForm');
  // Supabase aún sin passkeys encendidos: avisa y deja la contraseña.
  BE.pkOff = true;
  const A = await open('cel1', null, { pk: true });
  out.botonPrimero = !!A.$('#gatePk') && A.$('#gatePk').compareDocumentPosition(A.$('#gateForm')) === 4;
  out.respaldoContrasena = !!A.$('#gateForm [name=pass]');
  A.click(A.$('#gatePk')); await sleep(40);
  out.apagadoAvisa = /correo y contraseña/.test(A.$('#gateMsg').textContent) && !!A.$('#gate');
  BE.pkOff = false;
  A.click(A.$('#gatePk')); await sleep(40);
  out.sinLlaveAvisa = /aún no tiene Face ID/.test(A.$('#gateMsg').textContent);
  await A.login('cara@x.co', 'secreta123', 'up'); await sleep(6500); await A.go('#'); await sleep(30);
  out.noOfreceAlCrearCuenta = !A.$('#main [data-a=pkOn]');
  // Mismo celular, otra vez, entra con contraseña: se ofrece Face ID una vez.
  const B = await open('cel1', null, { pk: true });
  await B.login('cara@x.co', 'secreta123', 'in'); await sleep(6500); await B.go('#'); await sleep(30);
  out.ofreceDespuesDeContrasena = !!B.$('#main [data-a=pkOn]');
  B.click(B.$('#main [data-a=pkOn]')); await sleep(60);
  out.activado = B.w.SD_CLOUD.passkey.active() && !B.$('#main [data-a=pkOn]');
  // Abre de nuevo: entra con la cara, sin contraseña.
  const C = await open('cel1', null, { pk: true });
  C.click(C.$('#gatePk')); await sleep(150);
  out.entraConCara = !C.$('#gate');
  // Otro celular sin llave guardada no entra con la cara.
  const D = await open('cel2', null, { pk: true });
  D.click(D.$('#gatePk')); await sleep(60);
  out.otroCelularNo = !!D.$('#gate');
  out.errors = A.errors.concat(N.errors, B.errors, C.errors, D.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})();
