function somar(){
    let soma = 0;

    for(let i = 0; i < arguments.length; i++){
        soma += arguments[i];
    }
    
    return soma;
}

console.log(somar(10, 10, 10, 10));

//Utilizando o Rest

function somar2(...numeros){
    const soma = numeros.reduce((valorTotal, numero) => {
        valorTotal += numero;
        return valorTotal;
    },  0)
    return soma;
}

console.log(somar2(10, 10, 10, 10, 10));

// Utilizando o Spread

const array1 =  [1,2,3,4];
const array2 = [0,5,6,7];

const uniaoArrays = [...array1, ...array2 ];

console.log(uniaoArrays);

// Com objetos

const carroVolks = {
    fabricante: 'Volks',
    modelo: 'Gol'
}

const carroAna = {
    ...carroVolks,
    motor: 1.4
}

const carroJulia = {
    ...carroVolks,
    motor: 1.8
}

console.log(carroAna);


// Desestruturação

const {motor: motorCarroAna} = carroAna;
const {motor: motorCarroJulia} = carroJulia;

console.log(motorCarroAna, motorCarroJulia);
