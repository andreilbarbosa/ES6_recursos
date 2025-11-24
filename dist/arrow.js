"use strict";

var myFunction = function myFunction() {
  return 'Hello world!';
};
var retornaCar = function retornaCar() {
  return {
    fabricante: 'ford',
    modelo: 'fiesta'
  };
};
var carro = {
  velocidadeAtual: 40,
  acelerar: function acelerar() {
    this.velocidadeAtual += 0;
  },
  freiar: function freiar() {
    this.velocidadeAtual -= 40;
  }
};
carro.acelerar();
carro.freiar();
console.log(myFunction());
console.log(retornaCar());
console.log(carro.velocidadeAtual);