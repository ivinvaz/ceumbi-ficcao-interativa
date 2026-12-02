var mochila = [[],["❤","❤","❤"]]

const button = document.getElementById("ButtonJogar");
const botoesDisplay = document.getElementById("Botoes");
const jogoDisplay = document.querySelector(".Jogo");
const menuInicialDisplay = document.querySelector(".MenuInicial");
const legendaDisplay = document.querySelector(".Legenda");

const mapa = {
    mapaInicial: {
        sala0: {
            itensNecessarios: ["item3"],
            itensRecebidos: [],
            itensParaSobreviver: [],
            acessa: ["mapa1_sala0", "mapa1_sala1", "mapa1_sala2", "mapa1_sala3"],
            historia: "textoHistoria",
            textoBotao: "textoBotao",
            explorado: true,
            temVolta: true,
            mortal: false
        }
    },

    mapa1: {
        sala0: {itensNecessarios: [],itensRecebidos: ["item1"],itensParaSobreviver: [],acessa: ["mapa3_sala0", "mapa1_sala3"],historia: "textoHistoria",textoBotao: "textoBotao123",explorado: false,temVolta: true,mortal: false},
        sala1: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa3_sala0", "mapa2_sala3"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false},
        sala2: {itensNecessarios: ["item1"],itensRecebidos: ["item2"],itensParaSobreviver: [],acessa: ["mapa1_sala3", "mapa2_sala0"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false},
        sala3: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa2_sala3", "mapa2_sala1"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false}
    },

    mapa2: {
        sala0: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapaInicial_sala0", "mapa3_sala1", "mapa2_sala1"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala1: {itensNecessarios: ["item4"],itensRecebidos: [],itensParaSobreviver: ["item2"],acessa: ["mapa3_sala1", "mapa2_sala2", "mapa3_sala2"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala2: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa4_sala0", "mapa3_sala3", "mapa3_sala4"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala3: {itensNecessarios: [],itensRecebidos: ["item3"],itensParaSobreviver: ["item2"],acessa: ["mapa3_sala0"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false}
    },

    mapa3: {
        sala0: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala1: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala2: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala3: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala4: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true}
    },

    mapa4: {
        sala0: {itensNecessarios: ["item1", "item2", "item3", "item4"],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false}
    }
};

var coordAnterior = null;
var coordAtualId = "mapaInicial_sala0";
var coordAtual = encontrarSala(coordAtualId);

button.addEventListener("click", () => {
    menuInicialDisplay.style.display = "none";
    jogoDisplay.style.display = "flex";
    legendaDisplay.style.display = "flex";

    renderizarBotoes();
});

botoesDisplay.addEventListener("click", (event) => {

    let botaoClicado = event.target.closest("button");

    if (!botaoClicado) return;

    let proximoLocal = botaoClicado.id;

    if (!coordAtual.acessa.includes(proximoLocal)) return;

    let itensNecessarios = encontrarSala(proximoLocal).itensNecessarios;

    let itensDaMochila = mochila[0];

    let podeEntrar = itensNecessarios.every(item => itensDaMochila.includes(item));

    if (!podeEntrar) return;

    coordAnterior = coordAtualId;

    coordAtualId = proximoLocal;
    coordAtual = encontrarSala(coordAtualId);

    coordAtual.explorado = true;

    renderizarBotoes();

});

function renderizarBotoes() {
    limparComponente(botoesDisplay);

    coordAtual.acessa.forEach((local) => {
        let localApontado = encontrarSala(local);

        botoesDisplay.insertAdjacentHTML(
            "beforeend",
            criarBotao(
                local,
                localApontado.textoBotao,
                localApontado.itensNecessarios,
                localApontado
            )
        );
    });
}

function criarBotao(id, texto, itensNecessario, objeto) {
    let corBackground = "#6B7D7D";

    if(objeto.explorado) 
        if(objeto.mortal) corBackground = "#c71313"; 
        if(objeto.temVolta) corBackground = "#36644c"; 
        if(!objeto.temVolta) corBackground = "#3b2222"; 
    else 
        if(!objeto.itensNecessario) corBackground = "#000000";
        else if(!objeto.explorado)corBackground = "#4b193d";


    let itens = itensNecessario.join(" ") == "" ? "<br>" : itensNecessario.join(" ");
    return `
        <button
            id="${id}"
            style="
                background-color: ${corBackground};
                border: 1px solid ${corBackground};
                border-radius: 1rem;
                padding: 1rem;
                display: flex;
                flex-direction: column;
                flex:1;
                gap: 0.5rem;
                cursor: pointer;
            "
        >
            <span style="font-size: 0.9rem;">
                ${itens}
            </span>
            <span style="color: white; font-size: 0.9rem; font-weight: bold;">
                ${texto}
            </span>

        </button>
    `;
}

function limparComponente(component){
    component.replaceChildren();
}

function encontrarSala(local) {
    let [nomeMapa, nomeSala] = local.split("_");

    return mapa[nomeMapa][nomeSala];
}

// ISSUE 01 - Métodos da lógica de retorno

// Criar um método que verifica se na posição atual o botão de retorno deve ficar disponível, este método deve ser chamado em toda mudança de posicionamento.

// Criar um listener para quando o botão de retornar for usado, fazendo com que o usuário retorne a ultima posição registrada.

// ISSUE 2 - Métodos da lógica de itens

// Escolher os emojis que irão representar cada item.

// Criar um método que atualiza os itens na mochila e renderizados na tela.

// Criar um método que verifica se a mochila possue um item específico.

// ISSUE 3 - Métodos da lógica de dano

// Criar um método para verificar se um usuário está sem vida, se sim, vai ao final de gameover. Este método deve ser chamado a cada mudança de posicionamento ou alteração na vida.

// Criar um método para receber um dano e retirar um coração da tela.

// ISSUE 4 - Métodos da lógica de movimento

// Criar um método que verifica se a próxima casa é possível de ser acessada, caso não, renderiza uma mensagem na caixa de mensagens explicando o por que.

// ISSUE 5 - Cores na legenda e botões.

// Escolher as cores da legenda e dos botões e alterar no código a lógica dos seus métodos para que eles se adequem a elas corretamente.

// ISSUE 6 - História

// Desenvolver toda a história do jogo com base no mapa pré-estabelecido.
