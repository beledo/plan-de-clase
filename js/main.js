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

// Los filtros solo cambian la lista visible. El progreso siempre cuenta todas.
const buscar = document.querySelector("#buscar");
const filtros = document.querySelectorAll(".filtros button");
let filtro = "todas";

function cambiarFiltro(estado) {
  filtro = estado;
  filtros.forEach(function (boton) {
    boton.setAttribute("aria-pressed", boton.dataset.estado === filtro);
  });
}

buscar.addEventListener("input", mostrarTareas);
filtros.forEach(function (boton) {
  boton.addEventListener("click", function () {
    cambiarFiltro(boton.dataset.estado);
    mostrarTareas();
  });
});

function mostrarTareas() {
  lista.replaceChildren();
  const consulta = buscar.value.trim().toLowerCase();
  const visibles = tareas.filter(function (tarea) {
    const texto = (tarea.titulo + " " + tarea.asignatura).toLowerCase();
    if (filtro === "pendientes" && tarea.hecha) return false;
    if (filtro === "hechas" && !tarea.hecha) return false;
    return texto.includes(consulta);
  });
  visibles.forEach(crearFila);
  const hechas = tareas.filter(tarea => tarea.hecha).length;
  barra.max = tareas.length || 1;
  barra.value = hechas;
  document.querySelector("#avance").textContent = hechas + " de " + tareas.length + " completadas";
  const vacio = document.querySelector("#vacio");
  vacio.textContent = "";
  if (visibles.length === 0) vacio.textContent = "No hay tareas con esos filtros.";
  if (tareas.length === 0) vacio.textContent = "Añade una tarea para empezar.";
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
  buscar.value = "";
  cambiarFiltro("todas");
  aviso.textContent = "Tarea añadida a la lista.";
  guardarTareas();
});

mostrarTareas();

// Navegación y controles de vista
const enlaces = document.querySelectorAll("nav a");
function marcarSeccion() {
  const seccion = location.hash || "#tareas";
  enlaces.forEach(function (enlace) {
    if (enlace.hash === seccion) enlace.setAttribute("aria-current", "location");
    else enlace.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", marcarSeccion);
marcarSeccion();

const tema = document.querySelector("#tema");
tema.addEventListener("click", function () {
  const oscuro = document.body.classList.toggle("oscuro");
  tema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
});

const plegar = document.querySelector("#plegar");
const panel = document.querySelector("#panel");
plegar.addEventListener("click", function () {
  panel.hidden = !panel.hidden;
  plegar.textContent = panel.hidden ? "Mostrar" : "Ocultar";
  plegar.setAttribute("aria-expanded", !panel.hidden);
});

// Nager.Date devuelve también festivos regionales. Solo usamos los nacionales.
const estado = document.querySelector("#estado");
const tabla = document.querySelector("table");
const reintentar = document.querySelector("#reintentar");

async function cargarFestivos() {
  estado.textContent = "Consultando los próximos festivos…";
  reintentar.hidden = true;
  tabla.hidden = true;
  try {
    const respuesta = await fetch("https://date.nager.at/api/v3/NextPublicHolidays/ES");
    if (!respuesta.ok) throw new Error("Error de servidor");

    const datos = await respuesta.json();
    const nacionales = datos.filter(dia => dia.global).slice(0, 3);
    if (!nacionales.length) throw new Error("Sin festivos");

    const cuerpo = tabla.querySelector("tbody");
    cuerpo.replaceChildren();
    nacionales.forEach(function (dia) {
      const fila = cuerpo.insertRow();
      fila.insertCell().textContent = mostrarFecha(dia.date);
      fila.insertCell().textContent = dia.localName;
    });
    estado.textContent = "";
    tabla.hidden = false;
  } catch {
    estado.textContent = "No se han podido cargar los festivos. Revisa la conexión e inténtalo de nuevo.";
    reintentar.hidden = false;
  }
}

reintentar.addEventListener("click", cargarFestivos);
cargarFestivos();
