# Plan de clase

Una agenda para organizar entregas y consultar los próximos festivos nacionales de España.

## Planificación

| Requisito | Decisión |
| --- | --- |
| Temática | Agenda de tareas de estudio. |
| Objetivo | Anotar entregas, buscarlas por título o asignatura, marcarlas como hechas y consultar festivos para planificar la semana. |
| Público | Estudiantes de FP y bachillerato que compaginan varias asignaturas. |
| Alcance | Nacional, España. Las tareas se guardan en el navegador de cada usuario. |
| Nombre | Plan de clase |
| Logo | [Cuaderno con una marca de verificación](assets/logo.svg) |
| Colores | Verde petróleo #10594F, menta #DDF3E8, amarillo #FFD46A, tinta #192F2C y fondo #F7F8F4. |
| API externa | [Nager.Date](https://date.nager.at/api/v3/NextPublicHolidays/ES). Se muestran tres festivos comunes a toda España. |
| Títulos | Georgia. Título principal de 32 a 44 px y secciones de 24 px. |
| Texto | Arial, 16 px. |
| GitHub | https://github.com/beledo/plan-de-clase |
| Vercel | https://plan-de-clase.vercel.app |

## Bocetos

En móvil, la lista, el formulario y los festivos se apilan. En escritorio, el formulario queda a la derecha para poder ver la lista mientras se escribe.

[Ver boceto móvil](assets/boceto-mobile.jpg) · [Ver boceto de escritorio](assets/boceto-escritorio.jpg)

## Cómo usar la agenda

Abre [Plan de clase](https://plan-de-clase.vercel.app) o descarga el proyecto y abre `index.html`. La aplicación funciona con HTML, CSS y JavaScript sin librerías. La consulta de festivos necesita conexión a internet.

### Organizar las entregas

Al abrir la agenda por primera vez hay tres tareas de ejemplo. En **Nueva tarea**, escribe el título, escoge una asignatura y elige una fecha a partir de hoy. Al pulsar **Añadir tarea**, aparece al principio de la lista. Marca la casilla para darla por hecha o pulsa la × para eliminarla tras confirmar. La barra de progreso cuenta todas las tareas.

Los cambios se guardan en `localStorage`. Si cambias de navegador o dispositivo, tendrás otra lista.

![Agenda en escritorio con las tres tareas, el formulario y los próximos festivos](assets/capturas/agenda.png)

En [la vista móvil](assets/capturas/movil.png), el menú permite ir directamente a cada sección.

### Buscar y cambiar la vista

Escribe parte del título o de la asignatura. La lista se actualiza al escribir. Puedes combinar la búsqueda con **Pendientes** o **Hechas**. En la imagen se ven las tareas hechas que contienen «datos», con el modo oscuro activado y la tabla de festivos plegada.

![Resultado de combinar el filtro de tareas hechas y la búsqueda por asignatura](assets/capturas/filtro.png)

### Consultar los festivos

La página pide a Nager.Date los próximos festivos y selecciona los tres primeros válidos en todo el país. **Ocultar** y **Mostrar** pliegan y despliegan el panel. Si falla la petición, puedes seguir usando la agenda y pulsar **Volver a intentar** cuando recuperes la conexión.

![Aviso durante una prueba con un error de servidor simulado](assets/capturas/error.png)

## Declaración Transparente de IA

Se utilizó ChatGPT con Codex para planificar la agenda, crear los bocetos y las ilustraciones, generar el código HTML, CSS y JavaScript, probar las funciones en el navegador, preparar las capturas y la documentación y configurar la publicación en GitHub y Vercel.
