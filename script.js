// VARIÁVEIS

let tempo = 0;
let tempoInicial = 0;
let intervalo = null;
let pausado = false;

// SELETORES HTML

const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const campoTempo = document.querySelector("#tempoInicial");

const botaoIniciar = document.querySelector("#iniciar");
const botaoPausar = document.querySelector("#pausar");
const botaoReiniciar = document.querySelector("#reiniciar");

const progresso = document.querySelector("#progresso");

// FUNÇÃO PARA INICIAR

botaoIniciar.addEventListener("click", function() {

    // DESAFIO 2:
    // Impedir que existam vários intervalos.
    if (intervalo !== null) {
        alert("A contagem já está em andamento!");
        return;
    }

    // Só lê e valida o campo se NÃO estiver retomando de uma pausa
    if (!pausado) {
        // DESAFIO 1:
        // Verificar se o tempo informado é válido.
        if (
            campoTempo.value.trim() === "" ||
            !Number.isInteger(Number(campoTempo.value)) ||
            Number(campoTempo.value) <= 0
        ) {
            alert("Digite um tempo inteiro maior que zero!");
            return;
        }

        tempoInicial = Number(campoTempo.value);
        tempo = tempoInicial;
    }

    pausado = false;
    mensagem.textContent = "Contagem em andamento!";
    atualizarContador();

    // DESAFIO 3:
    // Criar a contagem utilizando setInterval().
    intervalo = setInterval(function() {
        tempo--;
        atualizarContador();
    }, 1000);

});

// FUNÇÃO PARA PAUSAR

botaoPausar.addEventListener("click", function() {
    if (intervalo === null) return; // Evita pausar se não estiver rodando

    // DESAFIO 4:
    // Interromper temporariamente a contagem.
    clearInterval(intervalo);
    intervalo = null;
    pausado = true;
    mensagem.textContent = "Contagem pausada!";
});

// FUNÇÃO PARA REINICIAR

botaoReiniciar.addEventListener("click", function() {
    clearInterval(intervalo);
    intervalo = null;
    pausado = false;

    contador.classList.remove("pulsar");

    if (tempoInicial > 0) {
        // DESAFIO 5:
        // Parar a contagem e recuperar o tempo inicial.
        tempo = tempoInicial;
        contador.className = "";
        document.body.style.background =
            "linear-gradient(135deg, #101827, #243b55)";
        mensagem.textContent = "Contagem reiniciada!";
        atualizarContador();
    } else {
        tempo = 0;
        contador.textContent = "00:00";
        progresso.style.width = "0%";
        mensagem.textContent = "Informe um tempo para começar!";
    }
});

// FUNÇÃO DE ATUALIZAÇÃO

function atualizarContador() {

    // DESAFIO 6:
    // Atualizar o número apresentado na página.
    contador.textContent = tempo;

    // DESAFIO 7:
    // Atualizar a barra de progresso.
    const porcentagem = (tempo / tempoInicial) * 100;
    progresso.style.width = porcentagem + "%";

    // DESAFIO 8:
    // Verificar se o tempo chegou a zero.
    if (tempo <= 0) {
        clearInterval(intervalo);
        intervalo = null;
        pausado = false;

        // DESAFIO 9:
        // Apresentar a mensagem final.
        mensagem.textContent = "Tempo esgotado!";
    }
}