const f = document.querySelector("#form");
const c = document.querySelector("#correo");
const m = document.querySelector("#msg");

f.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!c.value.includes("@")) {
        m.textContent = "Correo no válido";
        m.style.color = "red";
        return;
    }

    m.textContent = "¡Enviado!";
    m.style.color = "green";
});

