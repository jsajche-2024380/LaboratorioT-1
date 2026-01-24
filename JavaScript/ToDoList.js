let tareas = [];

const formTarea = document.getElementById("formTarea");
const inputTarea = document.getElementById("inputTarea");
const inputPrioridad = document.getElementById("inputPrioridad");
const listaTareas = document.getElementById("listaTareas");

formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    agregarTarea(inputTarea.value, inputPrioridad.value);
    formTarea.reset();
});

function agregarTarea(texto, prioridad) {
    const nuevaTarea = { id: Date.now(), texto, prioridad: parseInt(prioridad) };
    tareas.push(nuevaTarea);
    ordenarTareas();
    renderTareas();
}

function editarTarea(id) {
    const tarea = tareas.find(t => t.id === id);
    const nuevoTexto = prompt("Editar tarea:", tarea.texto);
    if (nuevoTexto) {
        tarea.texto = nuevoTexto;
        renderTareas();
    }
}

function eliminarTarea(id) {
    tareas = tareas.filter(t => t.id !== id);
    renderTareas();
}

function ordenarTareas() {
    tareas.sort((a, b) => a.prioridad - b.prioridad);
}

function renderTareas() {
    listaTareas.innerHTML = "";
    tareas.forEach(t => {
        const li = document.createElement("li");
        li.className = "tarea";

        const span = document.createElement("span");
        span.className = "textoTarea";
        span.textContent = `${t.texto} (Prioridad: ${t.prioridad})`;

        const divBotones = document.createElement("div");
        divBotones.className = "botonesAccion";

        const botonEditar = document.createElement("button");
        botonEditar.className = "botonEditar";
        botonEditar.textContent = "Editar";
        botonEditar.onclick = () => editarTarea(t.id);

        const botonEliminar = document.createElement("button");
        botonEliminar.className = "botonEliminar";
        botonEliminar.textContent = "Eliminar";
        botonEliminar.onclick = () => eliminarTarea(t.id);

        divBotones.appendChild(botonEditar);
        divBotones.appendChild(botonEliminar);

        li.appendChild(span);
        li.appendChild(divBotones);
        listaTareas.appendChild(li);
    });
}
