var mochila = [[],["❤","❤","❤"]]

const button = document.getElementById("ButtonJogar");
const botoesDisplay = document.getElementById("Botoes");
const botaoRetorno = document.getElementById("BotaoRetorno");
const vidaDisplay = document.getElementById("Vida");
const itemDisplay = document.getElementById("Itens");
const jogoDisplay = document.querySelector(".Jogo");
const menuInicialDisplay = document.querySelector(".MenuInicial");
const legendaDisplay = document.querySelector(".Legenda");

const mapa = {
    mapaInicial: {
        sala0: {
            itensNecessarios: ["🔑"],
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
        sala0: {itensNecessarios: [],itensRecebidos: ["🔦"],itensParaSobreviver: [],acessa: ["mapa3_sala0", "mapa1_sala3"],historia: "textoHistoria",textoBotao: "textoBotao123",explorado: false,temVolta: true,mortal: false},
        sala1: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa3_sala0", "mapa2_sala3"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false},
        sala2: {itensNecessarios: ["🔦"],itensRecebidos: ["😷"],itensParaSobreviver: [],acessa: ["mapa1_sala3", "mapa2_sala0"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false},
        sala3: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa2_sala3", "mapa2_sala1"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false}
    },

    mapa2: {
        sala0: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapaInicial_sala0", "mapa3_sala1", "mapa2_sala1"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala1: {itensNecessarios: [],itensRecebidos: ["🧪"],itensParaSobreviver: ["😷"],acessa: ["mapa3_sala1", "mapa2_sala2", "mapa3_sala2"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala2: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: ["mapa4_sala0", "mapa3_sala3", "mapa3_sala4"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false},
        sala3: {itensNecessarios: [],itensRecebidos: ["🔑"],itensParaSobreviver: ["😷"],acessa: ["mapa3_sala0"],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: true,mortal: false}
    },

    mapa3: {
        sala0: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala1: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala2: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala3: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala4: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: true},
        sala5: {itensNecessarios: [],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "GAME OVER!!",textoBotao: "",explorado: false,temVolta: false,mortal: true},
    },

    mapa4: {
        sala0: {itensNecessarios: ["🔦", "😷", "🔑", "🧪"],itensRecebidos: [],itensParaSobreviver: [],acessa: [],historia: "textoHistoria",textoBotao: "textoBotao",explorado: false,temVolta: false,mortal: false}
    }
};

var historico = [];
var coordAtualId = "mapaInicial_sala0";
var coordAtual = encontrarSala(coordAtualId);

button.addEventListener("click", () => {
    menuInicialDisplay.style.display = "none";
    jogoDisplay.style.display = "flex";
    legendaDisplay.style.display = "flex";

    renderizarBotoes();
});

botaoRetorno.addEventListener("click", () => {
    if (historico.length === 0) return;
    if (!coordAtual.temVolta) return;

    coordAtualId = historico.pop();
    coordAtual = encontrarSala(coordAtualId);

    coordAtual.explorado = true;

    renderizarBotoes();
});


botoesDisplay.addEventListener("click", (event) => {

    atualizarCoracoes();
    
    if(testarVida()) return;

    let botaoClicado = event.target.closest("button");

    if (!botaoClicado) return;

    let proximoLocal = botaoClicado.id;

    if (!coordAtual.acessa.includes(proximoLocal)) return;

    let itensNecessarios = encontrarSala(proximoLocal).itensNecessarios;

    let itensDaMochila = mochila[0];

    let podeEntrar = itensNecessarios.every(item => itensDaMochila.includes(item));

    if (!podeEntrar) return;

    historico.push(coordAtualId);

    coordAtualId = proximoLocal;
    coordAtual = encontrarSala(coordAtualId);

    if(coordAtual.itensRecebidos.length > 0){
        adicionarItem(coordAtual.itensRecebidos[0]);
    }
    atualizarItens();

    coordAtual.explorado = true;

    renderizarBotoes();

});

function renderizarBotoes() {
    limparComponente(botoesDisplay);

    if (!coordAtual?.acessa?.length) return;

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
    let corBackground = "#4b193d"; 

    if (objeto.itensNecessarios.length > 0) {
        corBackground = "#000000"; 
    } else if (objeto.explorado) {
        if (objeto.mortal) {
        corBackground = "#c71313";
        } else if (objeto.temVolta) {
        corBackground = "#36644c";
        } else {
        corBackground = "#3b2222";
        }
    }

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

function testarVida(){
    if(mochila[1]?.length === 0){
        
        coordAnterior = coordAtualId;

        coordAtualId = "mapa3_sala05";
        coordAtual = encontrarSala(coordAtualId);

        renderizarBotoes();
        
        return true;
    }
    return false;
}

function tomarDano(){
    mochila[1].pop();
}

function atualizarCoracoes(){
    vidaDisplay.textContent = mochila[1].join("");
}

function atualizarItens(){
    itemDisplay.textContent = mochila[0].join(" ");
}

function adicionarItem(item){
    if (mochila[0].includes(item)) return;
    mochila[0].push(item);
}
