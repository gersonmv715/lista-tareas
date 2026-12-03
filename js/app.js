const campoTarea = document.querySelector("#campo-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const mensajeError = document.querySelector("#mensaje-error");
const listaTareas = document.querySelector("#lista-tareas");

function crearTarea(texto) {
    const li= document.createElement("li");
    li.classList.add("tarea");

    const spantexto = document.createElement("span");
    spantexto.classList.add("tarea__texto");
    spantexto.textContent = texto;

    const btncompletar = document.createElement("button");
    btncompletar.classList.add("btn-completar");
    btncompletar.textContent = "Completar";

    const btneliminar = document.createElement("button");
    btneliminar.classList.add("btn-eliminar");
    btneliminar.textContent = "Eliminar";

    li.append(spantexto,btncompletar,btneliminar);
    listaTareas.append(li);
}

btnAgregar.addEventListener("click", function() {
    const texto = campoTarea.value.trim();
    if (texto === "") {
        mensajeError.textContent = "Por favor, ingresa una tarea.";
        return;
    }
    mensajeError.textContent = "";
    crearTarea(texto);
    campoTarea.value = "";
});

listaTareas.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button");

  // Si el clic no fue en un botón, no hacemos nada
  if (!boton) {
    return;
  }

  const tarea = boton.closest("li");

  if (boton.classList.contains("btn-completar")) {
    tarea.classList.add("tarea--completada");
    boton.disabled = true;
  }

  if (boton.classList.contains("btn-eliminar")) {
    tarea.remove();
  }
});

const contadores = document.querySelector("#contadores");
const barraProgreso = document.querySelector("#barra-progreso");
const textoProgreso = document.querySelector("#texto-progreso");

function actualizarResumen() {
  const total = listaTareas.querySelectorAll(".tarea").length;
  const completadas = listaTareas.querySelectorAll(".tarea--completada").length;
  const pendientes = total - completadas;

  let porcentaje = 0;
  if (total > 0) {
    porcentaje = Math.round((completadas / total) * 100);
  }

  contadores.textContent =
    "Total: " + total +
    " | Completadas: " + completadas +
    " | Pendientes: " + pendientes;

  barraProgreso.style.width = porcentaje + "%";
  textoProgreso.textContent = porcentaje + " % completado";
}

btnAgregar.addEventListener("click", function () {
  const texto = campoTarea.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe una tarea antes de agregar.";
    return;
  }

  mensajeError.textContent = "";
  crearTarea(texto);
  campoTarea.value = "";
  actualizarResumen();
});

listaTareas.addEventListener("click", function (evento) {
  const boton = evento.target.closest("button");

  if (!boton) {
    return;
  }

  const tarea = boton.closest("li");

  if (boton.classList.contains("btn-completar")) {
    tarea.classList.add("tarea--completada");
    boton.disabled = true;
  }

  if (boton.classList.contains("btn-eliminar")) {
    tarea.remove();
  }

actualizarResumen();
});


actualizarResumen();
