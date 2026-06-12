// =====================================
// SOLTEIROS FC
// SCRIPT FINAL - PARTE 1
// =====================================

let nomeJogador = "";
let idadeJogador = "";
let numeroContrato = "";

// -------------------------------------
// Gerar número do contrato
// -------------------------------------

function gerarNumeroContrato(){

const ano =
new Date().getFullYear();

const numero =
Math.floor(
    Math.random() * 900000
) + 100000;

return `SFC-${ano}-${numero}`;

}

// -------------------------------------
// Verificar contrato
// -------------------------------------

function verificarContrato(){

nomeJogador =
document
.getElementById("nome")
.value
.trim();

idadeJogador =
document
.getElementById("idade")
.value
.trim();

if(
    nomeJogador === "" ||
    idadeJogador === ""
){

    alert(
        "Preencha nome e idade."
    );

    return;
}

document
.getElementById(
    "textoExpirado"
)
.innerHTML =

`
Prezado(a)
<strong>${nomeJogador}</strong>,

após análise realizada pelo
Departamento de Permanência
Afetiva do Solteiros FC,
verificamos que seu contrato
encontra-se expirado.

Para continuar integrando
o elenco profissional do clube,
será necessária a renovação
do vínculo contratual.
`;

document
.getElementById("tela1")
.classList
.add("oculto");

document
.getElementById("tela2")
.classList
.remove("oculto");

}

// -------------------------------------
// Prosseguir renovação
// -------------------------------------

function prosseguirRenovacao(){

document
.getElementById("tela2")
.classList
.add("oculto");

document
.getElementById("tela3")
.classList
.remove("oculto");

}

// -------------------------------------
// Finalizar contrato
// -------------------------------------

function finalizarContrato(){

numeroContrato =
gerarNumeroContrato();

document
.getElementById("tela3")
.classList
.add("oculto");

document
.getElementById("tela4")
.classList
.remove("oculto");

const hoje =
new Date();

const dataFormatada =
hoje.toLocaleDateString(
    "pt-BR"
);

document
.getElementById(
    "numeroContrato"
)
.textContent =
numeroContrato;

document
.getElementById(
    "dataEmissao"
)
.textContent =
dataFormatada;

document
.getElementById(
    "textoContrato"
)
.innerHTML =

`
O Solteiros FC comunica
oficialmente a renovação
contratual do atleta
<strong>${nomeJogador}</strong>,
de <strong>${idadeJogador}
anos</strong>.

Após criteriosa avaliação
de desempenho, persistência
demonstrada em conversas
iniciadas sem sucesso,
visualizações sem resposta
e demais desafios da temporada,
a diretoria decidiu pela
extensão do vínculo.

O atleta permanece vinculado
ao Solteiros FC até
<strong>12 de junho de 2027</strong>,
permanecendo à disposição
do clube para futuras
competições afetivas.
`;

}
// =====================================
// SOLTEIROS FC
// SCRIPT FINAL - PARTE 2
// ASSINATURA DIGITAL
// =====================================

const canvas =
document.getElementById(
"assinaturaCanvas"
);

const ctx =
canvas.getContext("2d");

let desenhando = false;

// Aparência da assinatura

ctx.strokeStyle = "#000";
ctx.lineWidth = 3;
ctx.lineCap = "round";

// -------------------------------------
// Obter posição
// -------------------------------------

function obterPosicao(evento){

const rect =
canvas.getBoundingClientRect();

if(evento.touches){

    return {

        x:
        evento.touches[0].clientX -
        rect.left,

        y:
        evento.touches[0].clientY -
        rect.top
    };
}

return {

    x:
    evento.clientX -
    rect.left,

    y:
    evento.clientY -
    rect.top
};

}

// -------------------------------------
// Iniciar desenho
// -------------------------------------

function iniciarDesenho(evento){

desenhando = true;

const pos =
obterPosicao(evento);

ctx.beginPath();

ctx.moveTo(
    pos.x,
    pos.y
);

}

// -------------------------------------
// Desenhar
// -------------------------------------

function desenhar(evento){

if(!desenhando)
    return;

evento.preventDefault();

const pos =
obterPosicao(evento);

ctx.lineTo(
    pos.x,
    pos.y
);

ctx.stroke();

}

// -------------------------------------
// Finalizar desenho
// -------------------------------------

function pararDesenho(){

desenhando = false;

ctx.beginPath();

}

// -------------------------------------
// Limpar assinatura
// -------------------------------------

function limparAssinatura(){

ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
);

}

// -------------------------------------
// Eventos touch
// -------------------------------------

canvas.addEventListener(
"touchstart",
iniciarDesenho
);

canvas.addEventListener(
"touchmove",
desenhar
);

canvas.addEventListener(
"touchend",
pararDesenho
);

// -------------------------------------
// Eventos mouse
// -------------------------------------

canvas.addEventListener(
"mousedown",
iniciarDesenho
);

canvas.addEventListener(
"mousemove",
desenhar
);

canvas.addEventListener(
"mouseup",
pararDesenho
);

canvas.addEventListener(
"mouseleave",
pararDesenho
);

// -------------------------------------
// Guardar assinatura
// -------------------------------------

const finalizarOriginal =
finalizarContrato;

finalizarContrato =
function(){

const assinatura =
canvas.toDataURL();

finalizarOriginal();

document
.getElementById(
    "assinaturaFinal"
)
.src = assinatura;

};
// =====================================
// SOLTEIROS FC
// SCRIPT FINAL - PARTE 3
// QR CODE + DOWNLOAD
// =====================================

// -------------------------------------
// QR CODE
// -------------------------------------

function gerarQRCode(){

const areaQR =
document.getElementById(
    "qrcode"
);

areaQR.innerHTML = "";

const urlVerificacao =
"https://Gustavo-77.github.io/contrato-solteiros-fc";

new QRCode(
    areaQR,
    {
        text:
        urlVerificacao +
        "?contrato=" +
        numeroContrato,

        width:180,
        height:180
    }
);

}

// -------------------------------------
// Atualizar finalizarContrato
// -------------------------------------

const finalizarComAssinatura =
finalizarContrato;

finalizarContrato =
function(){

finalizarComAssinatura();

gerarQRCode();

};

// -------------------------------------
// Download do contrato
// -------------------------------------

function baixarContrato(){

const contrato =
document.getElementById(
    "tela4"
);

html2canvas(
    contrato
).then(function(canvas){

    const link =
    document.createElement(
        "a"
    );

    link.download =
    `Contrato-${numeroContrato}.png`;

    link.href =
    canvas.toDataURL(
        "image/png"
    );

    link.click();
});

}

// -------------------------------------
// Mensagem de inicialização
// -------------------------------------

console.log(
"Solteiros FC carregado com sucesso."
);
