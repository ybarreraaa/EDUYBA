/* Variable global */
let avatarSeleccionado = "";

/* 🔊 Función para hablar */
function hablar(texto) {

    const mensaje = new SpeechSynthesisUtterance(texto);

    mensaje.lang = "es-ES";

    mensaje.rate = 0.8;

    mensaje.pitch = 1;

    speechSynthesis.cancel();

    speechSynthesis.speak(mensaje);

}

/* 🎯 Selección de avatar */
function seleccionarAvatar(img) {

    document.querySelectorAll(".avatars img")
        .forEach(i => i.classList.remove("selected"));

    img.classList.add("selected");

    avatarSeleccionado = img.src;

    hablar("Avatar seleccionado");

}

/* ✅ Validación */
function validar() {

    let nombre = document.getElementById("nombre").value.trim();

    if (nombre === "") {

        hablar("Debe ingresar su nombre");

        return;

    }

    if (avatarSeleccionado === "") {

        hablar("Debes seleccionar un avatar");

        return;

    }

    localStorage.setItem("nombre", nombre);

    localStorage.setItem("avatar", avatarSeleccionado);

    hablar("Bienvenido " + nombre);

    setTimeout(() => {

        window.location.href = "inicio.html";

    }, 1500);

}

/* ⌨️ ENTER */
document.getElementById("nombre").addEventListener("keydown", function(e) {

    if (e.key === "Enter") {

        validar();

    }

});