// 1. Declaración del Arreglo
let lista = [];

// Obtener referencias a los elementos del DOM
const formulario = document.getElementById('formulario-datos'); // Corregido el nombre
const campoEntrada = document.getElementById('campo-entrada');  // Corregido el nombre
const listaContainer = document.getElementById('lista-container'); // Corregido mayúsculas
const mensajeError = document.getElementById('mensaje-error'); // Corregido mayúsculas

// 2. Función para Mostrar el Contenido del Arreglo (Renderizado)
function mostrarLista() {
    // Vaciar el contenedor antes de renderizar la lista actualizada
    listaContainer.innerHTML = '';

    if (lista.length === 0) {
        listaContainer.innerHTML = '<p>La lista está vacía.</p>';
        return;
    }

    // Crear elementos HTML a partir del arreglo
    lista.forEach((elemento, indice) => {
        const item = document.createElement('span');
        item.className = 'item';
        item.textContent = `${indice + 1}. ${elemento}`;
        listaContainer.appendChild(item);
    });
}

// 3. Funcionalidad para Añadir Elemento (Método push y Validación)
formulario.addEventListener('submit', function(evento) {
    // Previene que el formulario se envíe de forma tradicional (recarga de página)
    evento.preventDefault();

    const nuevoElemento = campoEntrada.value.trim();

    // Implementación de Validación: no añadir texto vacío
    if (nuevoElemento === "") {
        mensajeError.textContent = "Error: El campo no puede estar vacío.";
        return;
    }

    // Limpiar mensaje de error si la validación es exitosa
    mensajeError.textContent = "";

    // Añadir el elemento al arreglo (Método push)
    lista.push(nuevoElemento);

    // Actualizar la vista
    mostrarLista();

    // Limpiar el campo de entrada
    campoEntrada.value = '';
});

// 4. Implementación de Botones de Acción (shift, pop, sort)
function eliminarPrimero() { // Corregido el nombre de la función
    if (lista.length > 0) {
        // Eliminar el primer elemento (Método shift)
        lista.shift();
        mostrarLista();
    }
}

function eliminarUltimo() { // Corregido el nombre de la función
    if (lista.length > 0) {
        // Eliminar el último elemento (Método pop)
        lista.pop();
        mostrarLista();
    }
}

function ordenarLista() {
    // Ordenar la lista alfabéticamente (Método sort)
    lista.sort();
    mostrarLista();
}

// Mostrar la lista inicial al cargar la página (estará vacía)
mostrarLista(); // Corregido mayúscula
