//Para declarar um map:
let meuMap = new Map();

//Para atribuir um item ao map:
meuMap.set("nome", "Andrei");
meuMap.set("nome2", "Isabel");

console.log(meuMap);

//Para recuperar o valor de uma chave:
const nome = meuMap.get('nome');

console.log(nome);

//Para sabermos quantos itens há dentro do map:

console.log(meuMap.size);

//Para verificarmos se possui uma chave no map:

console.log(meuMap.has('sobrenome'));

//Para realizarmos iterações:

for(let chaves of meuMap.keys()){
    console.log(chaves); //Iterar apenas as chaves
}

for(let valores of meuMap.values()){
    console.log(valores); //Iterar apenas os valores
}

for (let [entradas, valores] of meuMap.entries()){
    console.log(`${entradas}: ${valores}`); //Iterar as entradas(itens)
};

// Para deletarmos um item do map:

meuMap.delete('nome2');

console.log(meuMap);

//Para limparmos os itens dentro de um map:

meuMap.clear();

console.log(meuMap);
console.log(meuMap.size);


//Para declarar um set:

const meuSet = new Set();

//Para adicionar um item:

meuSet.add('Andrei');

console.log(meuSet);

//O set não é uma estrutura que tem chave-valor, mas faz a leitura de ambos, 
// já que 1 item é tanto a chave quanto o valor.

//Ele também não aceita valores repetidos dentro dele, ótimo para tirar valores repetidos de
// uma Array.

//Como adicionar os valores de uma array para um set:

const arrayNomes = ['ANDREI', 'ISABEL', 'INHA', 'ZE', 'AMANDA', 'ANDREI'];

const arrayNomesSemRepetir = new Set([...arrayNomes]); 
//Como valor inicial, passamos o array [], e com o spread ..., 
// os valores da array: 'informando o nome da array'.

console.log(arrayNomesSemRepetir);

//Como informado anteriormente, a leitura dos itens podem ser tanto com keys() quanto com values():

console.log(arrayNomesSemRepetir.keys());
console.log(arrayNomesSemRepetir.values());
//Já que os itens dentro de um set é tanto a chave quanto o valor.
