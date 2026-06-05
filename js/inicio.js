let nombre = localStorage.getItem("nombre");
let avatar = localStorage.getItem("avatar");

if (!nombre || !avatar) {
    window.location.href = "index.html";
}

document.getElementById("nombre").textContent = nombre;
document.getElementById("avatar").src = avatar;

function cerrarSesion() {
    localStorage.clear();
    window.location.href = "index.html";
}