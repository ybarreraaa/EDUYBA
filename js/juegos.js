let puntajeAnterior = parseInt(localStorage.getItem("puntaje")) || 0;
let puntosJuego = 0;

document.addEventListener("DOMContentLoaded", () => {
    const puntajeEl = document.getElementById("puntaje");
    if (puntajeEl) {
        puntajeEl.textContent = puntajeAnterior;
    }
});

function arrastrar(event) {
    event.dataTransfer.setData("text", event.target.id);
}

function permitirSoltar(event) {
    event.preventDefault();
}

function soltar(event) {
    event.preventDefault();
    const id = event.dataTransfer.getData("text");
    const elemento = document.getElementById(id);
    if (!elemento) return;
    
    const respuestaJugador = elemento.dataset.valor;
    const respuestaCorrecta = event.target.dataset.respuesta;
    
    if (respuestaJugador === respuestaCorrecta) {
        event.target.innerHTML = elemento.innerHTML;
        event.target.style.background = "#9cff9c";
        elemento.style.display = "none";
        
        puntosJuego += 10;
        const puntajeEl = document.getElementById("puntaje");
        if (puntajeEl) {
            puntajeEl.textContent = puntajeAnterior + puntosJuego;
        }
        
        const mensajeEl = document.getElementById("mensaje");
        if (mensajeEl) {
            mensajeEl.innerHTML = "✅ ¡Correcto!";
            mensajeEl.className = "mensaje correcto";
        }
        hablar("¡Correcto!");
    } else {
        event.target.style.background = "#ff9b9b";
        const mensajeEl = document.getElementById("mensaje");
        if (mensajeEl) {
            mensajeEl.innerHTML = "❌ Intenta nuevamente";
            mensajeEl.className = "mensaje incorrecto";
        }
        hablar("Intenta nuevamente");
        
        setTimeout(() => {
            event.target.style.background = "#f8f9fa";
        }, 1000);
    }
}

function validarJuego(pagina) {
    const zonas = document.querySelectorAll(".zona");
    let completas = 0;
    
    zonas.forEach(zona => {
        const text = zona.textContent.trim();
        const isOriginal = text.includes("Moraleja del cuento") || 
                           text.includes("¿A quién visitaba Caperucita?") || 
                           text.includes("¿Dónde encontró al lobo?") || 
                           text.includes("¿Quién engañó a Caperucita?");
        if (!isOriginal) {
            completas++;
        }
    });
    
    if (completas === zonas.length) {
        localStorage.setItem("puntaje", puntajeAnterior + puntosJuego);
        const mensajeEl = document.getElementById("mensaje");
        if (mensajeEl) {
            mensajeEl.innerHTML = "🎉 ¡Excelente! Pasando al siguiente nivel...";
            mensajeEl.className = "mensaje correcto";
        }
        hablar("Excelente, completaste el juego");
        
        setTimeout(() => {
            window.location.href = pagina;
        }, 2000);
    } else {
        const mensajeEl = document.getElementById("mensaje");
        if (mensajeEl) {
            mensajeEl.innerHTML = "⚠ Debes completar todas las respuestas";
            mensajeEl.className = "mensaje incorrecto";
        }
        hablar("Debes completar todas las respuestas");
    }
}

function reiniciar() {
    location.reload();
}

function hablar(texto) {
    speechSynthesis.cancel();
    const voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    voz.rate = 1.0;
    speechSynthesis.speak(voz);
}
