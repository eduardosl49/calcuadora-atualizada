let forca = document.getElementById("for_base");
let destreza = document.getElementById("for_base"); 
let constituiçao = document.getElementById("for_base");
let inteligencia = document.getElementById("for_base");
let sabedoria = document.getElementById("for_base");
let carisma = document.getElementById("car_base"); 

let forD20 = document.getElementById("forD20");
let desD20 = document.getElementById("desD20");
let conD20 = document.getElementById("conD20");
let intD20 = document.getElementById("intD20");
let sabD20 = document.getElementById("sabD20");
let carD20 = document.getElementById("carD20");

let forMod = document.getElementById("forD20");
let desMod = document.getElementById("desMod");
let conMod = document.getElementById("conMod");
let intMod = document.getElementById("intMod");
let sabMod = document.getElementById("sabMod");
let carMod = document.getElementById("carMod"); 

let totalForca = document.getElementById('forTotal');
let totalDestreza = document.getElementById('desTotal');
let totalConstituicao = document.getElementById('conTotal');
let totalInteligencia = document.getElementById('intTotal');
let totalSabedoria = document.getElementById('sabTotal');
let totalCarisma = document.getElementById('carTotal');

let botaoDado = document.getElementById("dado");
let calcularBotao = document.getElementById("calcular");
let resetarBotao = document.getElementById("resetar");

calcularBotao.addEventListener('click', calcular);
resetarBotao.addEventListener('click', recarregarPagina);
botaoDado.addEventListener('click', camposD20);

function gerarNumeroAleatorio(){
    let array_numeros_aleatorios = [];

    for (let i = 0; i < 6; i++) {
        array_numeros_aleatorios[i] = Math.floor(20 * Math.random() + 1);
    }

    return array_numeros_aleatorios;
}

function camposD20(){
    numeros_d20 = gerarNumeroAleatorio();

    forD20.value = numeros_d20[0];
    desD20.value = numeros_d20[1];
    conD20.value = numeros_d20[2];
    intD20.value = numeros_d20[3];
    sabD20.value = numeros_d20[4];
    carD20.value = numeros_d20[5];

    modificador(numeros_d20);
}

function modificador(numeros_aleatorios){
    numeros_d20 = numeros_aleatorios;
    let mod = []

    for(let i = 0; i < 6; i++){
        valor = numeros_d20[i];
        if (valor > 15){
            mod[i] = Math.round(1 + (valor / 1.2));
        } else if (valor > 7) {
            mod[i] = (0 + (valor / 1.2)).toFixed(0);
        }else{
            mod[i] = Math.round(-1 + (valor / 0.8));
        }
    }

    forMod.value = mod[0];
    desMod.value = mod[1];
    conMod.value = mod[2];
    intMod.value = mod[3];
    sabMod.value = mod[4];
    carMod.value = mod[5];
}

function calcular(){
    totalForca.value = Number(forca.value) + Number(forMod.value);
    totalDestreza.value = Number(destreza.value) + Number(desMod.value);
    totalConstituicao.value = Number(constituicao.value) + Number(conMod.value);
    totalInteligencia.value = Number(inteligencia.value) + Number(intMod.value);
    totalSabedoria.value = Number(sabedoria.value) + Number(sabMod.value);
    totalCarisma.value = Number(carisma.value) + Number(carMod.value);
}

function recarregarPagina(){
    window.location.reload(true);
}