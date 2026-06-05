let puntajeAnterior = parseInt(localStorage.getItem("puntaje")) || 0;
let puntosJuego = 0;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("puntaje").innerHTML = puntajeAnterior;
});

function arrastrar(event){
    event.dataTransfer.setData(
        "text",
        event.target.id
    );
}

function permitirSoltar(event){
    event.preventDefault();
}

function soltar(event){
    event.preventDefault();

    const id = event.dataTransfer.getData("text");
    const elemento = document.getElementById(id);
    if (!elemento) return;

    const respuestaJugador = elemento.dataset.valor;
    const respuestaCorrecta = event.target.dataset.respuesta;

    if(respuestaJugador === respuestaCorrecta){
        event.target.innerHTML = elemento.innerHTML;
        event.target.style.background = "#8df5a6";
        elemento.style.display = "none";

        puntosJuego += 10;
        document.getElementById("puntaje").innerHTML = puntajeAnterior + puntosJuego;
        hablar("Correcto");
    } else {
        event.target.style.background = "#ff9b9b";
        hablar("Incorrecto");

        setTimeout(() => {
            event.target.style.background = "#ffffff";
        }, 1000);
    }
}

function validarJuego(){
    const zonas = document.querySelectorAll(".zona");
    let correctas = 0;

    zonas.forEach(zona => {
        const text = zona.innerHTML.trim();
        if(
            text !== "1" &&
            text !== "2" &&
            text !== "3"
        ){
            correctas++;
        }
    });

    if(correctas < 3){
        document.getElementById("mensaje").innerHTML = "⚠ Completa todo el orden del cuento";
        hablar("Debes completar todas las respuestas");
        return;
    }

    localStorage.setItem("puntaje", puntajeAnterior + puntosJuego);

    document.getElementById("mensaje").innerHTML = "🎉 Muy bien. Ordenaste correctamente el cuento.";
    hablar("Felicitaciones. Has completado el juego.");

    setTimeout(() => {
        window.location.href = "juego4.html";
    }, 3000);
}

function reiniciar(){
    location.reload();
}

function hablar(texto){
    speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    voz.rate = 1;
    speechSynthesis.speak(voz);
}