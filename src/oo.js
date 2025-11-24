// function Pokemon(nomePokemon, tipoPokemon){
//     this.nome = nomePokemon;
//     this.tipo = tipoPokemon;
// }

// const pikachu = new Pokemon('Pikachu', 'Elétrico');

class Pokemon{
    constructor(nomePokemon, tipoPokemon){
        this.nome = nomePokemon;
        this.tipo = tipoPokemon;
    }

    atacar(nomeAtaque){
        console.log(`${this.nome} atacou usando o ${nomeAtaque}`);
    }
}

class Pikachu extends Pokemon{
    #hp = 100;
    

    exibeHp(){
        console.log(this.#hp)
    }

    constructor(){
        super('Pikachu', 'Elétrico')
    }
}

const pikachu = new Pokemon('Pikachu', 'Elétrico');
const pikachu2 = new Pikachu();



console.log(pikachu);
console.log(pikachu2);

pikachu2.atacar('Choque do trovão');