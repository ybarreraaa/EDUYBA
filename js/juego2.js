let puntajeAnterior = parseInt(localStorage.getItem("puntaje")) || 0;
let puntosJuego = 0;
let respuestas = 0;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("puntaje").innerHTML = puntajeAnterior;
});

function leerPregunta(texto){
    speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    voz.rate = 0.9;
    speechSynthesis.speak(voz);
}

function responder(boton, correcta){
    const pregunta = boton.parentElement;
    const botones = pregunta.querySelectorAll("button");
    botones.forEach(btn => {
        if(!btn.classList.contains("audio")){
            btn.disabled = true;
        }
    });

    respuestas++;

    if(correcta){
        puntosJuego += 10;
        boton.style.background = "#4CAF50";
        boton.innerHTML = "✅ Correcto";
    } else {
        boton.style.background = "#F44336";
        boton.innerHTML = "❌ Incorrecto";
    }

    document.getElementById("puntaje").innerHTML = puntajeAnterior + puntosJuego;
}

function finalizar(){
    if(respuestas < 3){
        document.getElementById("resultado").innerHTML = "⚠ Debes responder todas las preguntas";
        return;
    }

    document.getElementById("resultado").innerHTML = "⭐ Puntaje Obtenido: " + puntosJuego + " / 30";

    let mensaje;
    if(puntosJuego >= 20){
        localStorage.setItem("puntaje", puntajeAnterior + puntosJuego);
        mensaje = "Felicitaciones. Has aprobado el juego.";
        setTimeout(() => {
            window.location.href = "juego3.html";
        }, 3000);
    } else {
        mensaje = "Debes intentarlo nuevamente.";
    }

    const voz = new SpeechSynthesisUtterance(mensaje);
    voz.lang = "es-ES";
    speechSynthesis.speak(voz);
}