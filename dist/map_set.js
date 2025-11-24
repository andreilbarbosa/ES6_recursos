"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t.return || t.return(); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
//Para declarar um map:
var meuMap = new Map();

//Para atribuir um item ao map:
meuMap.set("nome", "Andrei");
meuMap.set("nome2", "Isabel");
console.log(meuMap);

//Para recuperar o valor de uma chave:
var nome = meuMap.get('nome');
console.log(nome);

//Para sabermos quantos itens há dentro do map:

console.log(meuMap.size);

//Para verificarmos se possui uma chave no map:

console.log(meuMap.has('sobrenome'));

//Para realizarmos iterações:
var _iterator = _createForOfIteratorHelper(meuMap.keys()),
  _step;
try {
  for (_iterator.s(); !(_step = _iterator.n()).done;) {
    var chaves = _step.value;
    console.log(chaves); //Iterar apenas as chaves
  }
} catch (err) {
  _iterator.e(err);
} finally {
  _iterator.f();
}
var _iterator2 = _createForOfIteratorHelper(meuMap.values()),
  _step2;
try {
  for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
    var valores = _step2.value;
    console.log(valores); //Iterar apenas os valores
  }
} catch (err) {
  _iterator2.e(err);
} finally {
  _iterator2.f();
}
var _iterator3 = _createForOfIteratorHelper(meuMap.entries()),
  _step3;
try {
  for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
    var _step3$value = _slicedToArray(_step3.value, 2),
      entradas = _step3$value[0],
      _valores = _step3$value[1];
    console.log("".concat(entradas, ": ").concat(_valores)); //Iterar as entradas(itens)
  }
} catch (err) {
  _iterator3.e(err);
} finally {
  _iterator3.f();
}
;

// Para deletarmos um item do map:

meuMap.delete('nome2');
console.log(meuMap);

//Para limparmos os itens dentro de um map:

meuMap.clear();
console.log(meuMap);
console.log(meuMap.size);

//Para declarar um set:

var meuSet = new Set();

//Para adicionar um item:

meuSet.add('Andrei');
console.log(meuSet);

//O set não é uma estrutura que tem chave-valor, mas faz a leitura de ambos, 
// já que 1 item é tanto a chave quanto o valor.

//Ele também não aceita valores repetidos dentro dele, ótimo para tirar valores repetidos de
// uma Array.

//Como adicionar os valores de uma array para um set:

var arrayNomes = ['ANDREI', 'ISABEL', 'INHA', 'ZE', 'AMANDA', 'ANDREI'];
var arrayNomesSemRepetir = new Set([].concat(arrayNomes));
//Como valor inicial, passamos o array [], e com o spread ..., 
// os valores da array: 'informando o nome da array'.

console.log(arrayNomesSemRepetir);

//Como informado anteriormente, a leitura dos itens podem ser tanto com keys() quanto com values():

console.log(arrayNomesSemRepetir.keys());
console.log(arrayNomesSemRepetir.values());
//Já que os itens dentro de um set é tanto a chave quanto o valor.