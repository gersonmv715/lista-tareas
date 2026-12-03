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

listaTareas.addEventListener("click", function(event) {
   const boton = event.target.closest("button");

   if (!boton){
    return;
   }

   const tarea = boton.closest("li");

   if (boton.classList.contains("btn-completar")) {
    tarea.classList.toggle("tarea--completada");
    boton.disabled = true;
   }
   
   if (boton.classList.contains("btn-eliminar")) {
    tarea.remove();
   }
});