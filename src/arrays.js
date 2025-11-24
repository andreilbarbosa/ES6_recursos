const redesSociais = ['Instagram', 'Facebook', 'Twitter'];

for (let i = 0; i < redesSociais.length; i++){
    console.log(`Eu uso ${redesSociais[i]}`);
}

redesSociais.forEach(function(nomeRedeSocial){
    console.log(`Eu uso ${nomeRedeSocial}`);
})

// UTILIZAÇÃO DO MAP

const alunos = ['Andrei', 'Isabel', 'Rosilene', 'Amanda', 'Jose'];

const alunos2 = alunos.map(function(itemAtual){
    itemAtual = {
        nome: itemAtual,
        curso: 'FrontEnd'
    }
    return itemAtual;
})

const Rosilene = alunos2.find(function(item){
    return item.nome == 'Rosilene' //True or False
})

const indexRosilene = alunos2.findIndex(function(item){
    return item.nome == 'Rosilene' //True or False
})

console.log(Rosilene);
console.log(indexRosilene);

//Métodos de verificação

alunos2.push({
    nome: 'Pedro',
    curso: 'BackEnd'
})

// const todosAlunosFrontEnd = alunos2.every(function(item){
//     return item.curso == 'FrontEnd' //True or False
// })

const todosAlunosFrontEnd = alunos2.every(item => item.curso == 'FrontEnd');

const algumAlunoBackEnd = alunos2.some(function(item){
    return item.curso == 'BackEnd' && item.curso == 'FrontEnd' //True or False
})

console.log(todosAlunosFrontEnd);
console.log(algumAlunoBackEnd);

function filtroAlunosBackEnd(item){
    return item.curso == 'BackEnd'
}
const filtroBackEnd = alunos2.filter(filtroAlunosBackEnd);

console.log(filtroBackEnd);

const itensAlunos = alunos.reduce(function(alunos, aluno){
    return alunos += `${aluno} `;
}, '')

console.log(itensAlunos);

