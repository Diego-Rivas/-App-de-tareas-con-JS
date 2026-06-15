//Arreglo donde se iran guardando las tareas
let tareas = []

//Referenias a elementos del DOM
//Apuntamos a los elementos del HTML para poder manipularlos desde JS
const txtTarea = document.getElementById("txtTarea");
const prioridad = document.getElementById("prioridad");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

//Llamaremos a la funcion "agregarTarea" cada vez que se haga cick en el boton "Agregar"
btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea(){
    const nombreTarea = txtTarea.value.trim();
    const prioridadTarea = prioridad.value;
    if (nombreTarea == "" || prioridadTarea == ""){
        Swal.fire({
            icon: "warning",
            title: "Campos incompletos",
            text: "Debes escribir una tarea y seleccionar una prioridad.",
            confirmButtonText: 'Aceptar'
        });
        return;
    }
    const tarea = {
        nombre: nombreTarea,
        prioridad: prioridadTarea,
    };
    tareas.push(tarea)

    mostrarTareas();
    limpiarFormulario();

    Swal.fire({
        icon: "success",
        title: "Tarea agregada",
        text: "La tarea se agregó correctamente.",
        confirmButtonText: "Aceptar"
    });
}

function mostrarTareas(){
    listaTareas.innerHTML = "";
    
}