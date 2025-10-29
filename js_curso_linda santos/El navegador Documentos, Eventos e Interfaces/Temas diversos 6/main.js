// main.js - Código del curso JavaScript.info

// =======================================================================
// TEMA: 6.1 Mutation Observer - 22/05/2024
// Este bloque demuestra cómo utilizar la API MutationObserver para reaccionar
// a cambios en el DOM de una manera eficiente y no intrusiva.
// Se observa un elemento objetivo y se registran los tipos de mutaciones.
// Aprendí que es una herramienta muy poderosa para monitorear cambios dinámicos
// en la estructura de una página web, como adiciones/eliminaciones de nodos,
// cambios de atributos o modificaciones en el contenido de texto.
// =======================================================================
console.log("--- TEMA 6.1 Mutation Observer ---");

const targetElement = document.getElementById('targetElement');

// Opciones para el observador: qué tipo de cambios queremos observar.
const config = {
    attributes: true,       // Observar cambios en los atributos del elemento
    childList: true,        // Observar adiciones/eliminaciones de hijos
    subtree: true,          // Observar cambios en los descendientes del elemento
    characterData: true     // Observar cambios en el contenido de texto de los nodos
};

// Callback que se ejecuta cuando ocurren mutaciones.
const callback = function(mutationsList, observer) {
    for(const mutation of mutationsList) {
        if (mutation.type === 'childList') {
            console.log('Se han añadido o eliminado nodos hijos.', mutation);
            if (mutation.addedNodes.length > 0) {
                console.log('Nodos añadidos:', mutation.addedNodes);
            }
            if (mutation.removedNodes.length > 0) {
                console.log('Nodos eliminados:', mutation.removedNodes);
            }
        } else if (mutation.type === 'attributes') {
            console.log(`El atributo '${mutation.attributeName}' fue modificado.`, mutation);
        } else if (mutation.type === 'characterData') {
            console.log('El contenido de texto ha cambiado.', mutation);
        }
    }
    console.log('Mutación observada:', mutationsList);
};

// Crear una instancia del observador con el callback.
const observer = new MutationObserver(callback);

// Empezar a observar el elemento objetivo con la configuración especificada.
observer.observe(targetElement, config);
console.log('Mutation Observer iniciado para el elemento con ID "targetElement".');

// Funciones para provocar cambios y probar el observador
function changeContent() {
    console.log('--- Provocando cambio: cambiando contenido de texto ---');
    const span = targetElement.querySelector('.dynamic-span');
    if (span) {
        span.textContent = 'Contenido cambiado por botón: ' + new Date().toLocaleTimeString();
    }
}

function addAttribute() {
    console.log('--- Provocando cambio: añadiendo atributo ---');
    targetElement.setAttribute('data-timestamp', new Date().getTime());
}

function addChild() {
    console.log('--- Provocando cambio: añadiendo nodo hijo ---');
    const newDiv = document.createElement('div');
    newDiv.textContent = 'Nuevo hijo añadido: ' + Math.random().toFixed(2);
    newDiv.style.marginTop = '5px';
    targetElement.appendChild(newDiv);
}

// =======================================================================
// TEMA: 6.2 Selection y Range - 22/05/2024
// Este bloque explora las APIs Selection y Range, que permiten interactuar
// con el texto seleccionado por el usuario en el navegador o manipular
// selecciones programáticamente.
// Aprendí que `window.getSelection()` devuelve un objeto `Selection` que
// representa el rango de texto seleccionado por el usuario. Un `Range`
// representa un fragmento continuo del DOM, no necesariamente seleccionado.
// Es fundamental para funciones como editores de texto WYSIWYG.
// =======================================================================
console.log("\n--- TEMA 6.2 Selection y Range ---");

function getSelectionInfo() {
    const selection = window.getSelection();
    console.log('--- Información de la Selección Actual ---');
    if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        console.log('Selección actual:', selection.toString());
        console.log('Anchor Node:', range.startContainer, 'Offset:', range.startOffset);
        console.log('Focus Node:', range.endContainer, 'Offset:', range.endOffset);
        console.log('Contenido del Rango:', range.cloneContents());
    } else {
        console.log('No hay selección activa.');
    }
}

function createAndSelectRange() {
    console.log('--- Creando y Seleccionando Rango Programáticamente ---');
    const selectableText = document.getElementById('selectableText');
    const range = document.createRange();

    // Establecer el inicio del rango en el tercer nodo hijo (el nodo de texto "seleccionar texto")
    // y el final en el quinto nodo hijo (el nodo de texto "Intenta seleccionarlo...")
    // Esto es un poco avanzado ya que depende de la estructura exacta de 'selectableText'
    // Para simplificar, seleccionaremos desde el inicio hasta el final del párrafo.
    range.setStart(selectableText, 0); // Inicio del párrafo
    range.setEnd(selectableText, selectableText.childNodes.length); // Final del párrafo

    // Limpiar cualquier selección existente
    const selection = window.getSelection();
    selection.removeAllRanges();

    // Añadir el nuevo rango a la selección
    selection.addRange(range);
    console.log('Rango programático creado y seleccionado. Puedes verlo en la página.');
    console.log('Selección programática:', selection.toString());
}

// =======================================================================
// TEMA: 6.3 Loop de eventos: microtareas y macrotareas - 22/05/2024
// Este bloque explica y demuestra el funcionamiento del loop de eventos
// de JavaScript, centrándose en la distinción y el orden de ejecución
// entre microtareas (como Promesas) y macrotareas (como setTimeout, setInterval).
// Aprendí que las microtareas tienen mayor prioridad y se ejecutan antes
// de que el navegador renderice o procese la siguiente macrotarea en la cola.
// Entender esto es crucial para predecir el comportamiento de código asíncrono.
// =======================================================================
console.log("\n--- TEMA 6.3 Loop de eventos: microtareas y macrotareas ---");

const eventLoopOutput = document.getElementById('eventLoopOutput');
let outputLog = "";

function logToOutput(message) {
    outputLog += message + '\n';
    eventLoopOutput.textContent = outputLog;
    console.log(message);
}

function runEventLoopDemo() {
    outputLog = ""; // Limpiar la salida anterior
    eventLoopOutput.textContent = "";

    logToOutput('1. Inicio del script sincrónico');

    setTimeout(() => {
        logToOutput('5. Macrotarea: setTimeout (0ms)');
    }, 0);

    Promise.resolve().then(() => {
        logToOutput('3. Microtarea: Promesa resuelta 1');
    }).then(() => {
        logToOutput('4. Microtarea: Promesa resuelta 2');
    });

    logToOutput('2. Fin del script sincrónico');

    // Otro setTimeout para mostrar que van a la cola de macrotareas
    setTimeout(() => {
        logToOutput('6. Macrotarea: setTimeout (otro)');
    }, 0);
}

// Inicializar el log con un mensaje de instrucciones
logToOutput("Presiona 'Iniciar Demostración' y abre la consola (F12) para ver el orden de ejecución.");