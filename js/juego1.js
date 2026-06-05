let puntaje = 0;

// ARRASTRAR

function arrastrar(event){

    event.dataTransfer.setData(
        "text",
        event.target.id
    );

}

// PERMITIR SOLTAR

function permitirSoltar(event){

    event.preventDefault();

}

// SOLTAR

function soltar(event){

    event.preventDefault();

    const id =
    event.dataTransfer.getData("text");

    const elemento =
    document.getElementById(id);

    const respuesta =
    elemento.dataset.valor;

    const correcta =
    event.target.dataset.respuesta;

    // SI ES CORRECTO

    if(respuesta === correcta){

        event.target.innerHTML =
        event.target.innerHTML + " " +
        elemento.innerHTML;

        elemento.style.display =
        "none";

        event.target.style.background =
        "#9cff9c";

        puntaje += 10;

        document.getElementById(
            "puntaje"
        ).textContent = puntaje;

        document.getElementById(
            "mensaje"
        ).innerHTML =
        "✅ ¡Correcto!";

        const audio =
        new Audio("sounds/correcto.mp3");

        audio.play();

    }

    // INCORRECTO

    else{

        document.getElementById(
            "mensaje"
        ).innerHTML =
        "❌ Intenta nuevamente";

        const audio =
        new Audio("sounds/error.mp3");

        audio.play();

    }

}

// VALIDAR JUEGO

function validarJuego(pagina){

    const zonas =
    document.querySelectorAll(".zona");

    let completas = 0;

    zonas.forEach(zona => {

        if(
            zona.innerHTML.includes("🐺") ||
            zona.innerHTML.includes("👵") ||
            zona.innerHTML.includes("👧")
        ){

            completas++;

        }

    });

    if(completas === 3){

        localStorage.setItem(
            "puntaje",
            puntaje
        );

        document.getElementById(
            "mensaje"
        ).innerHTML =
        "🎉 ¡Muy bien!";

        const voz =
        new SpeechSynthesisUtterance(
            "Muy bien, completaste el juego"
        );

        voz.lang = "es-ES";

        speechSynthesis.speak(voz);

        setTimeout(() => {

            window.location.href =
            pagina;

        }, 2000);

    }

    else{

        document.getElementById(
            "mensaje"
        ).innerHTML =
        "⚠ Debes completar todas las respuestas";

    }

}

// REINICIAR

function reiniciar(){

    location.reload();

}