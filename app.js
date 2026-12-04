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


let siguienteId = 1; // Variable para llevar el seguimiento de cada incidencia


// Seleccionamos el formulario
const formulario = document.getElementById('formulario_incidencias');//se puede hacer con el id del botón tb
formulario.addEventListener('submit', function(event) { //event es el conjuto de datos del formulario al hacer submit, podemos llamarlo como queramos
event.preventDefault(); // Evitamos que se recargue la página al enviar el formulario

const descripcion = document.getElementById('descripcion').value;
const ubicacion = document.getElementById('ubicacion').value;

const prioridad = document.querySelector('input[name="prioridad"]:checked').value;

const estado = document.querySelector('input[name="estado"]:checked').value;

const incidencia = { //creamos la incidencia como un objeto con sus propiedades
    id: siguienteId,
    descripcion: descripcion,
    ubicacion: ubicacion,
    prioridad: prioridad,
    estado: estado
};
//aumentamos el id
siguienteId++;

//creamos una fila
const fila = document.createElement('tr');
//le asignamos un atributo data-id con el id que le acabamos de dar a la incidencia
fila.setAttribute('data-id', incidencia.id);//esto es para luego relacionar la fila con su tarjeta

function crearCelda(texto) {
    const celda = document.createElement('td'); //creamos la celda

    celda.appendChild(document.createTextNode(texto)); //le añadimos el texto que le pasamos como argumento

    return celda;
}
const celdaDescripcion = crearCelda(incidencia.descripcion);
const celdaUbicacion = crearCelda(incidencia.ubicacion);
const celdaPrioridad = crearCelda(incidencia.prioridad);
const celdaEstado = crearCelda(incidencia.estado);

fila.appendChild(celdaDescripcion);
fila.appendChild(celdaUbicacion);
fila.appendChild(celdaPrioridad);
fila.appendChild(celdaEstado);

document.querySelector('#tabla_incidencias tbody').appendChild(fila);

const tarjeta = document.createElement('div');

tarjeta.classList.add('tarjeta');

tarjeta.setAttribute('data-id', incidencia.id);

const titulo = document.createElement('h3');

titulo.appendChild(document.createTextNode(incidencia.descripcion));


const textoUbicacion = document.createElement('p');
textoUbicacion.appendChild(
    document.createTextNode('Ubicación: ' + incidencia.ubicacion)
);

const textoPrioridad = document.createElement('p');
textoPrioridad.appendChild(
    document.createTextNode('Prioridad: ' + incidencia.prioridad)
);

const textoEstado = document.createElement('p');
textoEstado.appendChild(
    document.createTextNode('Estado: ' + incidencia.estado)
);

tarjeta.appendChild(titulo);
tarjeta.appendChild(textoUbicacion);
tarjeta.appendChild(textoPrioridad);
tarjeta.appendChild(textoEstado);

document.getElementById('tarjetas_incidencias').appendChild(tarjeta);

formulario.reset();










});


function generarTarjetaIncidencia(objetoDatos) {

    // Crear el contenedor de la tarjeta
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('tarjeta');

    tarjeta.setAttribute('data-id', objetoDatos.id);

    // Crear el título
    const titulo = document.createElement('h3');
    titulo.appendChild(
        document.createTextNode(objetoDatos.descripcion)
    );

    // Crear el párrafo de ubicación
    const textoUbicacion = document.createElement('p');
    textoUbicacion.appendChild(
        document.createTextNode('Ubicación: ' + objetoDatos.ubicacion)
    );

    // Crear el párrafo de prioridad
    const textoPrioridad = document.createElement('p');
    textoPrioridad.appendChild(
        document.createTextNode('Prioridad: ' + objetoDatos.prioridad)
    );

    // Crear el párrafo de estado
    const textoEstado = document.createElement('p');
    textoEstado.appendChild(
        document.createTextNode('Estado: ' + objetoDatos.estado)
    );

    // Crear el botón
    const botonResolver = document.createElement('button');
    botonResolver.appendChild(
        document.createTextNode('Marcar como resuelta')
    );

    // Introducir todos los elementos en la tarjeta
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(textoUbicacion);
    tarjeta.appendChild(textoPrioridad);
    tarjeta.appendChild(textoEstado);
    tarjeta.appendChild(botonResolver);

    // Devolver la tarjeta
    return tarjeta;
}

const filasIniciales = document.querySelectorAll('#tabla_incidencias tbody tr');

const tarjetas = document.getElementById('tarjetas_incidencias');

let siguienteId = 1;

filasIniciales.forEach(function(fila) {

    const celdas = fila.querySelectorAll('td');

    const incidencia = {
        id: siguienteId,
        descripcion: celdas[0].textContent,
        ubicacion: celdas[1].textContent,
        prioridad: celdas[2].textContent,
        estado: celdas[3].textContent
    };

    siguienteId++;

    fila.setAttribute('data-id', incidencia.id);

    const tarjeta = generarTarjetaIncidencia(incidencia);

    tarjetas.appendChild(tarjeta);

});