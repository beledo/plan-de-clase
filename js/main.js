const formulario = document.querySelector("#formulario");
const titulo = document.querySelector("#titulo");
const asignatura = document.querySelector("#asignatura");
const fecha = document.querySelector("#fecha");
const lista = document.querySelector("#lista");
const aviso = document.querySelector("#aviso");
const barra = document.querySelector("#barra");
const hoy = new Date();

document.querySelector("#hoy").textContent = hoy.toLocaleDateString("es-ES", {
  weekday: "long", day: "numeric", month: "long"
});

// Las fechas de los campos de tipo date se escriben como año-mes-día.
function fechaEnDias(dias) {
  const dia = new Date();
  dia.setDate(dia.getDate() + dias);
  return dia.toLocaleDateString("sv-SE");
}

function mostrarFecha(valor) {
  const dia = new Date(valor + "T00:00:00");
  return dia.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" });
}

fecha.min = fechaEnDias(0);

// La primera visita muestra tres ejemplos que se pueden borrar.
let tareas = [
  { titulo: "Preparar el formulario HTML", asignatura: "Lenguajes de marcas", fecha: fechaEnDias(1), hecha: false },
  { titulo: "Practicar consultas SQL", asignatura: "Bases de datos", fecha: fechaEnDias(3), hecha: false },
  { titulo: "Repasar los bucles", asignatura: "Programación", fecha: fechaEnDias(0), hecha: true }
];

try {
  const guardadas = localStorage.getItem("agenda");
  if (guardadas) tareas = JSON.parse(guardadas);
} catch {
  aviso.textContent = "No se han podido leer las tareas guardadas.";
}

function guardarTareas() {
  try {
    localStorage.setItem("agenda", JSON.stringify(tareas));
  } catch {
    aviso.textContent = "No se pueden guardar los cambios en este navegador.";
  }
  mostrarTareas();
}

function crearFila(tarea) {
  const fila = document.createElement("li");
  const etiqueta = document.createElement("label");
  const casilla = document.createElement("input");
  const texto = document.createElement("span");
  const nombre = document.createElement("strong");
  const detalle = document.createElement("small");
  const borrar = document.createElement("button");

  nombre.textContent = tarea.titulo;
  detalle.textContent = tarea.asignatura + " · " + mostrarFecha(tarea.fecha);
  casilla.type = "checkbox";
  casilla.checked = tarea.hecha;
  if (tarea.hecha) fila.classList.add("hecha");

  casilla.addEventListener("change", function () {
    tarea.hecha = casilla.checked;
    aviso.textContent = "";
    guardarTareas();
  });

  borrar.textContent = "×";
  borrar.setAttribute("aria-label", "Eliminar " + tarea.titulo);
  borrar.addEventListener("click", function () {
    if (confirm("¿Eliminar «" + tarea.titulo + "»?")) {
      tareas.splice(tareas.indexOf(tarea), 1);
      aviso.textContent = "Tarea eliminada.";
      guardarTareas();
    }
  });

  texto.append(nombre, detalle);
  etiqueta.append(casilla, texto);
  fila.append(etiqueta, borrar);
  lista.append(fila);
}

function mostrarTareas() {
  lista.replaceChildren();
  tareas.forEach(crearFila);
  const hechas = tareas.filter(tarea => tarea.hecha).length;
  barra.max = tareas.length || 1;
  barra.value = hechas;
  document.querySelector("#avance").textContent = hechas + " de " + tareas.length + " completadas";
  document.querySelector("#vacio").textContent = tareas.length ? "" : "Añade una tarea para empezar.";
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  tareas.unshift({
    titulo: titulo.value.trim(),
    asignatura: asignatura.value,
    fecha: fecha.value,
    hecha: false
  });
  formulario.reset();
  aviso.textContent = "Tarea añadida a la lista.";
  guardarTareas();
});

mostrarTareas();
