const btnIniciarSesion = document.querySelector(".iniciar-sesion");

btnIniciarSesion.addEventListener("click", function () {
  if (btnIniciarSesion.textContent === "Iniciar Sesión") {
    btnIniciarSesion.textContent = "Cerrar Sesión";
  }
});

const btnAgregarDefinicion = document.querySelector(".agregar-definicion");

btnAgregarDefinicion.addEventListener("click", function () {
  btnAgregarDefinicion.style.display = "none";
});

const botonesMeGusta = document.querySelectorAll(".me-gusta");

botonesMeGusta.forEach(function (boton) {
  boton.addEventListener("click", function () {
    let nombre = "";
    if (boton.id === "gato-atigrado") {
      nombre = "Gato Atigrado";
    } else if (boton.id === "golden-retriever") {
      nombre = "Golden Retriever";
    }
    let likes = parseInt(boton.textContent);
    likes++;
    boton.textContent = likes + " me gusta";
    alert(nombre + " was liked");
  });
});
