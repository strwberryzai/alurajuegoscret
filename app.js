const titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego Numero Secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un numero entre 1 y 10';
let numeroSecreto = generarNumeroSecreto();
console.log(numeroSecreto);
let numeroIntentos = 1;
let listaNumerosSorteados = [];

function asignarTextoElemento(elemento, texto) {
    let elemetoHTML = document.querySelector(elemento);
    elemetoHTML.innerHTML = texto;
    return elemetoHTML;
}

function intentoDeUsuario() {
    verificarNumeroSecreto();
}
function verificarNumeroSecreto() {
   
    let numeroUsuario = Number(document.getElementById('valorUsuario').value);
    if (Number.isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > 10) {
        asignarTextoElemento("p", "Ingresa un número entre 1 y 10");
        return;
    }
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Felicidades, has adivinado el numero secreto en ${numeroIntentos} ${numeroIntentos === 1 ? "intento" : "intentos"}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        // Deshabilitar entrada hasta reiniciar
        const botonIntentar = document.getElementById('intentar');
        const inputUsuario = document.getElementById('valorUsuario');
        if (botonIntentar) botonIntentar.setAttribute('disabled', true);
        if (inputUsuario) inputUsuario.setAttribute('disabled', true);
        //el usuario no acerto el numero secreto
    } else if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento("p", "El numero secreto es menor");
    } else {
        asignarTextoElemento("p", "El numero secreto es mayor");
    }
    numeroIntentos++;
    limpiarJuego();
    
    return;
}
function limpiarJuego() {
    let valorCaja = document.querySelector("#valorUsuario");
    valorCaja.value = "";
    return valorCaja;
}


function generarNumeroSecreto() {
    // Si ya se usaron todos los números, reinicia el ciclo de disponibles
    if (listaNumerosSorteados.length === 10) {
        listaNumerosSorteados = [];
    }

    let nuevoNumero;
    do {
        nuevoNumero = Math.floor(Math.random() * 10) + 1;
    } while (listaNumerosSorteados.includes(nuevoNumero));

    listaNumerosSorteados.push(nuevoNumero);
    return nuevoNumero;
}
function reiniciarJuego() {
    limpiarJuego();
    asignarTextoElemento("p", "Indica un numero entre 1 y 10");
    document.getElementById('reiniciar').setAttribute('disabled', true);
    numeroIntentos = 1;
    numeroSecreto = generarNumeroSecreto();
    console.log(numeroSecreto);
    // Rehabilitar controles
    const botonIntentar = document.getElementById('intentar');
    const inputUsuario = document.getElementById('valorUsuario');
    if (botonIntentar) botonIntentar.removeAttribute('disabled');
    if (inputUsuario) inputUsuario.removeAttribute('disabled');
    return;
}

asignarTextoElemento("h1", "Juego Numero Secreto yey");
asignarTextoElemento("p", "Indica un numero entre 1 y 10");

// Enlazar botón Intentar
const botonIntentar = document.getElementById('intentar');
if (botonIntentar) {
    botonIntentar.addEventListener('click', intentoDeUsuario);
}







