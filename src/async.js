//O JS é uma linguagem singlethread. Ou seja, consegue fazer o processamento usando apenas um thread.


function demorada (){
}


const funcaoDemorada = new Promise((resolve, reject) => {
    try{
        let resultado = 0;
        for(let i = 0; i < 1000000000; i++){
            resultados++;
        }
        resolve(resultado);
    } catch(e){
        reject('Deu erro :(');
    }
})

const sistemaLogin = (login, senha) =>{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`bem vindo ${login}`)
        }, 1500)
    })
}


async function programaPrincipal(){
    sistemaLogin('Andrei', 1234).then(resultado =>{
        console.log(resultado);
    })
    
    console.log('inicio');
    await funcaoDemorada.then(resultado => console.log(resultado)).catch(erro => console.log(erro));
    console.log('fim');
}

programaPrincipal();