const mensagem = document.querySelector("p")
const scoreHumano = document.querySelector("#pontuacao")
const scorePC = document.querySelector("#pontuacao-computador")

let pontuacaoHumana = 0
let pontuacaoPC = 0

const escolhaHumana = (human) => {
    inicioDeJogo(human, escolhaComputador())
}


const escolhaComputador = () => {

    const seletores = ['pedra', 'papel', 'tesoura']
    const valor = Math.floor(Math.random() * 3)

    return seletores[valor]
}

const inicioDeJogo = (humano, pc) => {
    console.log("Você escolheu: " + humano + " e a Maquina escolheu: " + pc)

    if (humano === pc) {
        mensagem.innerHTML = 'Deu empate 😌'
    }
    else if ((humano === 'pedra' && pc === 'tesoura') || 
    (humano === 'papel' && pc === 'pedra') || 
    (humano === 'tesoura' && pc === 'papel')) {
        pontuacaoHumana++
        scoreHumano.innerHTML = pontuacaoHumana
        mensagem.innerHTML = 'Você ganhou 😁'
    }
    else{ pontuacaoPC++
        scorePC.innerHTML = pontuacaoPC
        mensagem.innerHTML = 'Você perdeu 😔'}
}
