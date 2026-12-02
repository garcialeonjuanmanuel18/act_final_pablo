document.getElementById('analizar_estados').addEventListener('click', function() {
    // Seleccionamos las filas
    const filas = document.querySelectorAll('#tabla_incidencias tr');
    //# porque cuando es ID se pone #
    //nombre de la tabla es tabla_incidencias
    // tr para decirle que coja cada fila de la tabla

    filas.forEach(function(fila) {
    // Seleccionamos fila a fila
    if(fila.textContent.includes('Resuelta')) {
        // Agregamos la clase 'resuelta' a la fila
        fila.classList.add('resuelta');
    }
});
});