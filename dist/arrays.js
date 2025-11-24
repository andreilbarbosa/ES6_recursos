"use strict";

var redesSociais = ['Instagram', 'Facebook', 'Twitter'];
for (var i = 0; i < redesSociais.length; i++) {
  console.log("Eu uso ".concat(redesSociais[i]));
}
redesSociais.forEach(function (nomeRedeSocial) {
  console.log("Eu uso ".concat(nomeRedeSocial));
});

// UTILIZAÇÃO DO MAP

var alunos = ['Andrei', 'Isabel', 'Rosilene', 'Amanda', 'Jose'];
var alunos2 = alunos.map(function (itemAtual) {
  itemAtual = {
    nome: itemAtual,
    curso: 'FrontEnd'
  };
  return itemAtual;
});
var Rosilene = alunos2.find(function (item) {
  return item.nome == 'Rosilene'; //True or False
});
var indexRosilene = alunos2.findIndex(function (item) {
  return item.nome == 'Rosilene'; //True or False
});
console.log(Rosilene);
console.log(indexRosilene);

//Métodos de verificação

alunos2.push({
  nome: 'Pedro',
  curso: 'BackEnd'
});

// const todosAlunosFrontEnd = alunos2.every(function(item){
//     return item.curso == 'FrontEnd' //True or False
// })

var todosAlunosFrontEnd = alunos2.every(function (item) {
  return item.curso == 'FrontEnd';
});
var algumAlunoBackEnd = alunos2.some(function (item) {
  return item.curso == 'BackEnd' && item.curso == 'FrontEnd'; //True or False
});
console.log(todosAlunosFrontEnd);
console.log(algumAlunoBackEnd);
function filtroAlunosBackEnd(item) {
  return item.curso == 'BackEnd';
}
var filtroBackEnd = alunos2.filter(filtroAlunosBackEnd);
console.log(filtroBackEnd);
var itensAlunos = alunos.reduce(function (alunos, aluno) {
  return alunos += "".concat(aluno, " ");
}, '');
console.log(itensAlunos);