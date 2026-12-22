const test = require('node:test');
const assert = require('node:assert');
const C = require('../jogo/cheiro.js');
const T = require('../jogo/textos.js');
const NOMES = ['Café', 'Laranja', 'Canela', 'Chocolate', 'Alho'];

test('sem ruído, os cinco cheiros simulados são reconhecidos', () => {
  for (const id of C.IDS) assert.equal(C.reconhecer(C.sentir(id, 0)).id, id);
});
test('ar limpo (ruído 15): 1.000 leituras, todas certas', () => {
  const r = C.semente(1); let ok = 0;
  for (let i = 0; i < 1000; i++) { const id = C.IDS[i % 5]; ok += C.reconhecer(C.sentir(id, 15, r)).id === id; }
  assert.equal(ok, 1000);
});
test('ar muito misturado (ruído 95) faz a simulação errar às vezes, e ainda ganha do chute', () => {
  const r = C.semente(2); let ok = 0;
  for (let i = 0; i < 1000; i++) { const id = C.IDS[i % 5]; ok += C.reconhecer(C.sentir(id, 95, r)).id === id; }
  assert.ok(ok > 400 && ok < 1000, String(ok));
});
test('leitura e cheiro inválidos são recusados', () => {
  assert.throws(() => C.reconhecer([1, 2]));
  assert.throws(() => C.sentir('gasolina', 0));
  assert.throws(() => C.ordem('gasolina'));
});
test('a ordem é só texto curto', () => {
  assert.equal(C.ordem('cafe'), '{"solte":"cafe"}');
  assert.equal(C.bytes(C.ordem('cafe')), 16);
});
test('o link vai e volta com acento, vírgula, & e # no nome', () => {
  const n = ['Café', 'Limão, siciliano', 'Alho & sal', 'Erva #1', '100% cacau'];
  const l = C.montaLink('https://x.y/jogo/?lang=es#velho', 3, n, 'pt');
  assert.ok(l.startsWith('https://x.y/jogo/?lang=pt#solte=4&potes='));
  assert.deepEqual(C.leLink(new URL(l).hash), { pote: 3, nomes: n });
});
test('link estragado não vira ordem', () => {
  for (const h of ['', '#solte=6&potes=a,b,c,d,e', '#solte=1&potes=a,b', '#solte=1&potes=a,a,b,c,d', '#solte=1&potes=%E0%A4%A,b,c,d,e', '#outra'])
    assert.equal(C.leLink(h), null, h);
});
test('nomes vazios ou repetidos são recusados', () => {
  assert.ok(C.nomesValidos(NOMES));
  assert.ok(!C.nomesValidos(['Café', ' café ', 'a', 'b', 'c']));
  assert.ok(!C.nomesValidos(['', 'b', 'c', 'd', 'e']));
});
test('o sorteio usa os cinco potes de forma parecida', () => {
  const c = [0, 0, 0, 0, 0];
  C.sorteio(10000, C.semente(3)).forEach(x => c[x]++);
  c.forEach(x => assert.ok(x > 1800 && x < 2200, String(c)));
});
test('chance no chute: conta conferida', () => {
  assert.equal(C.chanceNoChute(0, 10).toFixed(6), '1.000000');
  assert.equal(C.chanceNoChute(5, 10).toFixed(4), '0.0328');
  assert.equal(C.chanceNoChute(4, 10).toFixed(4), '0.1209');
});
test('placar: 2 em 10 é chute, 4 é talvez, 5 já é nariz; trocas contadas', () => {
  const faz = k => Array.from({ length: 10 }, (_, i) => ({ certo: 1, palpite: i < k ? 1 : 2 }));
  assert.equal(C.placar(faz(2)).nivel, 'chute');
  assert.equal(C.placar(faz(4)).nivel, 'talvez');
  const p = C.placar(faz(5));
  assert.equal(p.nivel, 'nariz'); assert.equal(p.porcento, 50);
  assert.deepEqual(p.trocas, [{ certo: 1, palpite: 2, vezes: 5 }]);
  assert.equal(C.placar([]).nivel, 'chute');
});
test('os três idiomas têm os mesmos textos e as mesmas marcas {x}', () => {
  const marcas = s => (String(s).match(/\{\w+\}/g) || []).sort().join();
  for (const l of ['en', 'es']) {
    assert.deepEqual(Object.keys(T[l]).sort(), Object.keys(T.pt).sort());
    for (const k in T.pt) assert.equal(marcas(T[l][k]), marcas(T.pt[k]), l + '.' + k);
  }
});
