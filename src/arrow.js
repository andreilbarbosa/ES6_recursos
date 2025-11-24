const myFunction = () => 'Hello world!';

const retornaCar = () => (
    {
        fabricante: 'ford',
        modelo: 'fiesta'
    }
);

const carro = {
    velocidadeAtual: 40,
    acelerar: function (){
        this.velocidadeAtual += 0;
    },
    freiar: function () {
        this.velocidadeAtual -= 40;
    }
}

carro.acelerar();
carro.freiar();

console.log(myFunction());
console.log(retornaCar());

console.log(carro.velocidadeAtual);
