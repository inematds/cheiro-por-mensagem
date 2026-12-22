/* Cheiro por mensagem — a lógica, sem tela. Roda no navegador e no Node (testes).
   A simulação dos sensores é inventada para ensinar: não são medidas de um nariz eletrônico real. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.Cheiro = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var IDS = ['cafe', 'laranja', 'canela', 'chocolate', 'alho'];
  var SENSORES = 8;
  // Padrão simulado de cada cheiro em 8 sensores (0 a 100).
  var PERFIS = {
    cafe:      [82, 35, 64, 20, 71, 44, 15, 58],
    laranja:   [18, 88, 25, 70, 12, 33, 76, 21],
    canela:    [40, 22, 85, 48, 30, 79, 52, 12],
    chocolate: [70, 48, 40, 14, 86, 25, 30, 74],
    alho:      [25, 60, 12, 90, 45, 68, 20, 83]
  };
  var MAX_NOME = 24;

  // Gerador com semente, para os testes darem sempre o mesmo resultado.
  function semente(n) {
    var s = n >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sentir(id, ruido, rng) {
    if (!PERFIS[id]) throw new Error('cheiro desconhecido: ' + id);
    rng = rng || Math.random;
    return PERFIS[id].map(function (v) {
      return Math.max(0, Math.min(100, Math.round(v + (rng() * 2 - 1) * (ruido || 0))));
    });
  }

  // Compara a leitura com os cinco padrões e fica com o mais próximo.
  function reconhecer(leitura) {
    if (!Array.isArray(leitura) || leitura.length !== SENSORES) throw new Error('a leitura precisa de 8 números');
    var lista = IDS.map(function (id) {
      var soma = 0;
      PERFIS[id].forEach(function (v, i) { soma += Math.pow(v - leitura[i], 2); });
      return { id: id, semelhanca: Math.max(0, Math.round(100 - Math.sqrt(soma / SENSORES))) , d: soma };
    }).sort(function (a, b) { return a.d - b.d; });
    return { id: lista[0].id, lista: lista.map(function (x) { return { id: x.id, semelhanca: x.semelhanca }; }) };
  }

  function ordem(id) {
    if (IDS.indexOf(id) < 0) throw new Error('cheiro desconhecido: ' + id);
    return JSON.stringify({ solte: id });
  }
  function bytes(texto) { return new TextEncoder().encode(texto).length; }

  function limpaNome(n) { return String(n == null ? '' : n).replace(/\s+/g, ' ').trim().slice(0, MAX_NOME); }

  // Nomes iguais deixariam o palpite sem resposta certa.
  function nomesValidos(nomes) {
    if (!Array.isArray(nomes) || nomes.length !== 5) return false;
    var vistos = {};
    return nomes.every(function (n) {
      var k = limpaNome(n).toLowerCase();
      if (!k || vistos['_' + k]) return false;
      return (vistos['_' + k] = true);
    });
  }

  // O link leva a ordem depois do "#": essa parte não é enviada ao servidor da página.
  function montaLink(base, pote, nomes, lang) {
    if (!(pote >= 0 && pote < 5) || !nomesValidos(nomes)) throw new Error('ordem inválida');
    return base.split(/[?#]/)[0] + '?lang=' + (lang || 'pt') + '#solte=' + (pote + 1) +
      '&potes=' + nomes.map(function (n) { return encodeURIComponent(limpaNome(n)); }).join(',');
  }
  function leLink(hash) {
    var m = /^#?solte=([1-5])&potes=([^&]+)$/.exec(hash || '');
    if (!m) return null;
    var nomes;
    try { nomes = m[2].split(',').map(function (x) { return limpaNome(decodeURIComponent(x)); }); }
    catch (e) { return null; }
    return nomesValidos(nomes) ? { pote: +m[1] - 1, nomes: nomes } : null;
  }

  // Cada rodada é sorteada sozinha: o mesmo pote pode repetir.
  function sorteio(n, rng) {
    rng = rng || Math.random;
    var s = [];
    for (var i = 0; i < n; i++) s.push(Math.floor(rng() * 5));
    return s;
  }

  // Chance de acertar pelo menos k em n só chutando entre cinco potes.
  function chanceNoChute(k, n) {
    var total = 0;
    for (var i = k; i <= n; i++) {
      var c = 1;
      for (var j = 0; j < i; j++) c = c * (n - j) / (j + 1);
      total += c * Math.pow(0.2, i) * Math.pow(0.8, n - i);
    }
    return Math.min(1, total);
  }

  function placar(rodadas) {
    var n = rodadas.length, k = 0, trocas = {};
    rodadas.forEach(function (r) {
      if (r.certo === r.palpite) k++;
      else { var t = r.certo + '>' + r.palpite; trocas[t] = (trocas[t] || 0) + 1; }
    });
    var p = n ? chanceNoChute(k, n) : 1;
    return {
      acertos: k, total: n, porcento: n ? Math.round(100 * k / n) : 0, chance: p,
      nivel: n && p < 0.05 ? 'nariz' : (n && k / n > 0.2 ? 'talvez' : 'chute'),
      trocas: Object.keys(trocas).map(function (t) {
        var x = t.split('>'); return { certo: +x[0], palpite: +x[1], vezes: trocas[t] };
      }).sort(function (a, b) { return b.vezes - a.vezes; })
    };
  }

  return { IDS: IDS, PERFIS: PERFIS, semente: semente, sentir: sentir, reconhecer: reconhecer, ordem: ordem, bytes: bytes,
    limpaNome: limpaNome, nomesValidos: nomesValidos, montaLink: montaLink, leLink: leLink, sorteio: sorteio,
    chanceNoChute: chanceNoChute, placar: placar };
});
