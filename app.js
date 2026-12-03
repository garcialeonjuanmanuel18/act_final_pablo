function limpiarSeleccion() {
    const filas = document.querySelectorAll('#tabla_incidencias tr');

    filas.forEach(function(fila) {
        fila.classList.remove('seleccionado');
    });
}


document.getElementById('analizar_estados').addEventListener('click', function() {
    // Seleccionamos las filas
    const filas = document.querySelectorAll('#tabla_incidencias tr');
    //# porque cuando es ID se pone #
    //nombre de la tabla es tabla_incidencias
    // tr para decirle que coja cada fila de la tabla
//for each siempre tiene dos parametros, el primero es la fila y el segundo es el indice, da igual cómo los llames
    filas.forEach(function(fila) {
    // Seleccionamos fila a fila
    if(fila.textContent.includes('Resuelta')) {
        // Agregamos la clase 'resuelta' a la fila
        fila.classList.add('resuelta');
    }
});
});

document.getElementById('resaltar_urgentes').addEventListener('click', function() {
    // Seleccionamos las filas
    const filas = document.querySelectorAll('#tabla_incidencias tr');
    
    filas.forEach(function(fila) {
        // Seleccionamos fila a fila
        if(fila.textContent.includes('Alta')) {
            // Agregamos la clase 'urgente' a la fila
            //Toggle sirve para activar y desactivar
            fila.classList.toggle('urgente');
        }
        
    });
});

document.getElementById('resaltar_pares').addEventListener('click', function() {
    const filas = document.querySelectorAll('#tabla_incidencias tr:nth-child(even)'); // Seleccionamos las filas pares (excluyendo la cabecera)
    filas.forEach(function(fila) {
        fila.classList.toggle('seleccionado');
    });
});

document.getElementById('resaltar_impares').addEventListener('click', function() {
    const filas = document.querySelectorAll('#tabla_incidencias tr:nth-child(odd)'); // Seleccionamos las filas impares (excluyendo la cabecera)
    
    filas.forEach(function(fila) {
        fila.classList.toggle('seleccionado');
    });
});

document.getElementById('resaltar_pendientes').addEventListener('click', function() {
    const filas = document.querySelectorAll('#tabla_incidencias tr:not(.resuelta)');
    
    filas.forEach(function(fila) {
            fila.classList.toggle('seleccionado');
    });
});

document.getElementById('restaurar_tabla').addEventListener('click', function() {
    const filas = document.querySelectorAll('#tabla_incidencias tr');
    filas.forEach(function(fila) {
        fila.classList.remove('resuelta', 'urgente', 'seleccionado');
    });
});