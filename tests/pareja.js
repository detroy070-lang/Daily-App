const { open, BE, sleep } = require('./harness.js');
const STEP = () => {};
(async () => {
  const out = {};
  // Daniel crea su cuenta
  const A = await open('daniel');
  out.gate = A.txt('#gate').slice(0, 60);
  await A.login('daniel@x.co', 'secreta123', 'up');
  out.gateGone = !A.$('#gate'); out.onboard = A.txt('#sheet').slice(0, 30);
  for (const k of ['plata', 'agenda', 'nosotros', 'vehiculo']) A.click(A.d.querySelector('[data-a=toggleNeed][data-v=' + k + ']'));
  A.click(A.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await A.slow();
  await A.say('Gasté 12 mil en empanadas'); A.click(A.d.querySelector('[data-a=savePend]')); await sleep(30);
  await A.say('el SOAT vence el 20 de diciembre'); A.click(A.d.querySelector('[data-a=savePend]')); await sleep(30);
  await A.say('Pagué 60 mil del mercado, mitad y mitad'); A.click(A.d.querySelector('[data-a=savePend]')); await sleep(30);
  await A.say('cine con ella el sábado'); A.click(A.d.querySelector('[data-a=savePend]')); await sleep(800);
  out.tablesAfterA = { items: BE.tables.items.length, shared: BE.tables.shared.length, profiles: BE.tables.profiles.length, cols: [...new Set(BE.tables.items.map(r => r.col))] };
  STEP('laura');
  // Laura entra en otro teléfono y se une con el código de Daniel
  const B = await open('laura');
  await B.login('laura@x.co', 'otra1234', 'up');
  B.click(B.d.querySelector('[data-a=toggleNeed][data-v=nosotros]')); B.click(B.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await B.slow();
  await B.go('nosotros'); out.lauraBefore = B.txt().slice(0, 260);
  const code = BE.couples.find(c => c.id === BE.members['uid_daniel']).code;
  let jf = B.d.querySelector('form[data-form=joinCode]'); jf.querySelector('[name=code]').value = 'mal'; jf.dispatchEvent(new B.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30); out.badCode = B.txt('#joinMsg');
  B.w.location.reload = () => {};
  jf = B.d.querySelector('form[data-form=joinCode]'); jf.querySelector('[name=code]').value = code.toLowerCase(); jf.dispatchEvent(new B.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30);
  const B2 = await open('laura', { user: { id: 'uid_laura', email: 'laura@x.co' } }); await sleep(150);
  await B2.go('nosotros'); out.lauraNos = B2.txt().slice(0, 330);
  await B2.go('plata'); out.lauraSeesDanielMovs = /empanadas/i.test(B2.txt());
  await B2.say('cena con él el viernes'); B2.click(B2.d.querySelector('[data-a=savePend]')); await sleep(80);
  const A3 = await open('daniel', { user: { id: 'uid_daniel', email: 'daniel@x.co' } }); await sleep(150);
  await A3.go('nosotros'); out.danielNos = A3.txt().slice(0, 300); out.danielSeesLauraPlan = /Cena/i.test(A3.txt());
  STEP('compartir');
  // Daniel comparte su espacio Vehículo desde "Qué compartimos"
  A3.click(A3.d.querySelector('[data-a=pairSheet]')); await sleep(30); out.pairSheet = A3.txt('#sheet').slice(0, 520);
  const shBox = A3.d.querySelector('[data-f=spShare]'); shBox.checked = true; shBox.dispatchEvent(new A3.w.Event('change', { bubbles: true })); await sleep(120);
  out.sharedDocs = BE.tables.shared.map(r => r.id).filter(x => /^(space_|rec_)/.test(x)).length; out.danielPrivRecsLeft = BE.tables.items.filter(r => r.user_id === 'uid_daniel' && r.col === 'recs').length;
  A3.click(A3.d.querySelector('[data-a=closeSheet]')); await sleep(10);
  // Daniel marca las empanadas como "de los dos" al editarlas
  await A3.go('plata'); const emp = [...A3.d.querySelectorAll('[data-a=edit][data-v=mov]')].find(b => /Empanadas/.test(b.textContent)); A3.click(emp); await sleep(10);
  const ck = A3.d.querySelector('[data-f=edChk][data-k=compartido]'); ck.checked = true; ck.dispatchEvent(new A3.w.Event('change', { bubbles: true })); A3.click(A3.d.querySelector('[data-a=saveEdit]')); await sleep(80);
  out.gmDoc = BE.tables.shared.filter(r => /^gm_/.test(r.id)).map(r => r.data.concepto);
  STEP('ajustes');
  // Ajustes: cuenta, hojas, correo de Google, cambio de contraseña y reparar
  A3.w.location.hash = ''; await sleep(40);
  A3.click(A3.d.querySelector('[data-a=openSettings]')); await sleep(40); 
  out.settingsExcel = A3.txt('#sheet').match(/Tu hoja de Excel.{0,200}/)?.[0];
  const k0 = BE.keys['uid_daniel']; A3.click(A3.d.querySelector('[data-a=rotateLink]')); await sleep(60); out.linkRotated = BE.keys['uid_daniel'] !== k0;
  A3.click(A3.d.querySelector('[data-a=newCodeAsk]')); await sleep(5); A3.click(A3.d.querySelector('[data-a=newCode]')); await sleep(30); out.newCode = A3.txt('#codeBox').match(/NEWCODE-\w+/)?.[0];
  A3.click(A3.d.querySelector('[data-a=passSheet]')); await sleep(10); const pf = A3.d.querySelector('form[data-form=newPass]'); pf.querySelector('[name=p1]').value = 'nueva12345'; pf.querySelector('[name=p2]').value = 'nueva12345'; pf.dispatchEvent(new A3.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30);
  out.passChanged = BE.users['daniel@x.co'].password === 'nueva12345';
  STEP('laura2');
  // Laura ve el Vehículo compartido y agrega algo
  const B3 = await open('laura', { user: { id: 'uid_laura', email: 'laura@x.co' } }); await sleep(150);
  out.lauraTiles = [...B3.d.querySelectorAll('.tile .lbl')].map(x => x.textContent);
  const vt = [...B3.d.querySelectorAll('a.tile')].find(a => /Vehículo/.test(a.textContent)); await B3.go(vt.getAttribute('href').slice(1)); out.lauraVeh = B3.txt().slice(0, 220);
  const rf = B3.d.querySelector('form[data-form=recDue]'); rf.querySelector('[name=t]').value = 'Revisión frenos'; rf.querySelector('[name=d]').value = '2026-12-20'; rf.dispatchEvent(new B3.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(80);
  await B3.go('nosotros'); out.lauraSeesEmpanadas = /Empanadas/.test(B3.txt());
  await sleep(100); await A3.go(vt.getAttribute('href').slice(1)); out.danielSeesFrenos = /Revisión frenos/.test(A3.txt());
  STEP('amigo');
  // Un amigo: cuenta propia, no ve nada de la pareja
  const C = await open('amigo'); await C.login('pedro@x.co', 'pedro1234', 'up'); await sleep(40);
  C.click(C.d.querySelector('[data-a=toggleNeed][data-v=nosotros]')); C.click(C.d.querySelector('[data-a=applyNeeds]')); await sleep(30); await C.slow();
  await C.go('nosotros'); out.amigoNos = C.txt().slice(0, 200); out.amigoSeesCine = /Cine|Mercado/.test(C.txt());
  // Pedro intenta usar el código de la pareja completa
  const cf = C.d.querySelector('form[data-form=joinCode]'); cf.querySelector('[name=code]').value = code; cf.dispatchEvent(new C.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30); out.fullCode = C.txt('#joinMsg');
  // comentario
  await C.go(''); C.click(C.d.querySelector('[data-a=openSettings]')); await sleep(10); C.click(C.d.querySelector('#sheet [data-a=feedbackSheet]')); await sleep(10);
  const ff = C.d.querySelector('form[data-form=feedback]'); ff.querySelector('[name=t]').value = 'Me gustaría un modo para el gimnasio'; ff.dispatchEvent(new C.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30);
  out.feedback = BE.tables.feedback.map(f => f.user_id + ': ' + f.texto + ' ' + JSON.stringify(f.ctx).slice(0, 60));
  const D = await open('x'); await D.login('daniel@x.co', 'mala', 'in'); out.badPass = D.txt('#gateMsg');
  out.signupCode = A.codeShown;
  D.d.querySelector('#gateReset').click(); await sleep(10); let rf2 = D.d.querySelector('#recForm');
  rf2.querySelector('[name=email]').value = 'daniel@x.co'; rf2.querySelector('[name=code]').value = 'mal'; rf2.querySelector('[name=pass]').value = 'otra99999'; rf2.dispatchEvent(new D.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30); out.recBad = D.txt('#recMsg');
  rf2.querySelector('[name=code]').value = BE.codes['daniel@x.co'].toLowerCase(); rf2.dispatchEvent(new D.w.Event('submit', { bubbles: true, cancelable: true })); await sleep(30); out.recScreen = D.txt('#gate').slice(0, 60);
  const sv2 = D.d.querySelector('#saved'); sv2.checked = true; sv2.dispatchEvent(new D.w.Event('change', { bubbles: true })); D.d.querySelector('#go').click(); await sleep(200);
  out.recLoggedIn = !D.d.querySelector('#gate') && BE.users['daniel@x.co'].password === 'otra99999';
  out.tables = { items: BE.tables.items.length, shared: BE.tables.shared.map(r => r.couple_id + ':' + (r.data.texto || r.data.concepto || r.data.kind)) };
  const A4 = await open('daniel', { user: { id: 'uid_daniel', email: 'daniel@x.co' } }); await sleep(1300);
  await A4.go('plata'); out.homeSheetHref = (A4.d.querySelector('#main a.btn[href*="excel?k="]') || {}).href; out.plataTop = A4.txt().match(/Mi hoja de economía.{0,60}/)?.[0];
  await A4.go('nosotros'); out.nosCoupleSheet = (A4.d.querySelector('#main a[href*="t=pareja"]') || {}).href;
  out.errors = [A, B, B2, A3, B3, C, D, A4].map(x => x.errors);
  console.log(JSON.stringify(out, null, 1)); process.exit(0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
