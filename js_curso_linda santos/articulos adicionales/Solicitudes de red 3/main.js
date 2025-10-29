// =============================================================================
// TEMA: 3.1 Depuración en el navegador — 20/05/2024
// Este bloque muestra cómo usar console.log() para depurar mensajes en el navegador.
// También se puede usar console.warn(), console.error() y console.info().
// =============================================================================
console.log("3.1 Depuración en el navegador: Iniciando script main.js"); // Mensaje de inicio
const output3_1 = document.getElementById('output-3-1');

try {
    let a = 10;
    let b = 5;
    let suma = a + b;
    console.log("3.1 Depuración: La suma de a y b es:", suma); // Muestra el resultado de la suma
    output3_1.innerHTML += `<ul><li>Mensaje de consola: "La suma de a y b es: ${suma}"</li></ul>`;

    let obj = { nombre: "Juan", edad: 30 };
    console.log("3.1 Depuración: Objeto de ejemplo:", obj); // Muestra un objeto
    output3_1.innerHTML += `<ul><li>Mensaje de consola: "Objeto de ejemplo: { nombre: 'Juan', edad: 30 }"</li></ul>`;

    console.warn("3.1 Depuración: Esto es una advertencia."); // Muestra una advertencia
    output3_1.innerHTML += `<ul><li>Mensaje de consola: "Esto es una advertencia" (aparece en amarillo)</li></ul>`;

    // Simulación de un error
    // throw new Error("¡Algo salió mal!"); // Descomentar para ver un error en la consola
} catch (error) {
    console.error("3.1 Depuración: Se capturó un error:", error.message); // Muestra un error
    output3_1.innerHTML += `<ul><li>Mensaje de consola: "Se capturó un error: ${error.message}" (aparece en rojo)</li></ul>`;
}
console.log("3.1 Depuración en el navegador: Script main.js finalizado para esta sección.");
output3_1.innerHTML += `<p>Revisa la consola (F12) para ver todos los mensajes detallados.</p>`;


// =============================================================================
// TEMA: 3.2 Estilo de codificación — 20/05/2024
// Este bloque demuestra cómo escribir código con un estilo consistente y legible.
// Incluye indentación adecuada, espacios, nombres de variables descriptivos y
// evitar líneas excesivamente largas.
// =============================================================================
const output3_2 = document.getElementById('output-3-2');
const code3_2 = document.getElementById('code-3-2');

function calcularAreaRectangulo(ancho, alto) { // Nombres de funciones camelCase
    // Espacios alrededor de operadores y después de comas
    const area = ancho * alto; // Variables descriptivas
    return area;
}

const rectanguloAncho = 10;
const rectanguloAlto = 5;
const areaTotal = calcularAreaRectangulo(rectanguloAncho, rectanguloAlto);

output3_2.innerHTML = `El área del rectángulo es: ${areaTotal}`;

// Código para mostrar en la sección 3.2
const styledCode = `function calcularAreaRectangulo(ancho, alto) {
    const area = ancho * alto;
    return area;
}

const rectanguloAncho = 10;
const rectanguloAlto = 5;
const areaTotal = calcularAreaRectangulo(rectanguloAncho, rectanguloAlto);`;

code3_2.textContent = styledCode; // Usar textContent para evitar problemas con HTML

console.log("3.2 Estilo de codificación: Código formateado y legible demostrado.");


// =============================================================================
// TEMA: 3.3 Comentarios — 20/05/2024
// Este bloque se centra en el uso de comentarios para documentar el código.
// Se utilizan comentarios de línea (//) y de bloque (/* ... */) para explicar
// secciones, funciones, variables o cualquier lógica compleja.
// =============================================================================

// Comentario de una sola línea:
// Esta variable almacena el nombre del usuario.
let userName = "Alice";

/*
    Comentario de bloque:
    Esta función saluda al usuario utilizando su nombre.
    Es un ejemplo simple para demostrar la sintaxis de comentarios de bloque.
    Puede extenderse para incluir parámetros, valor de retorno, etc.
*/
function greetUser(name) {
    console.log(`3.3 Comentarios: ¡Hola, ${name}!`);
}

greetUser(userName); // Llamada a la función para ejecutar el saludo.

// Un comentario al final de una línea para explicar un detalle.
let counter = 0; // Inicializamos el contador en cero.

/*
    console.log("3.3 Comentarios: Este código está comentado y no se ejecutará.");
    let x = 10;
    let y = 20;
    console.log(x + y);
*/
// console.log("3.3 Comentarios: Aquí termina la sección de comentarios en main.js.");


// =============================================================================
// TEMA: 3.4 Fetch — 20/05/2024
// Uso básico de la API Fetch para realizar una solicitud GET a una API pública.
// Se obtiene una publicación de JSONPlaceholder.
// =============================================================================
const output3_4 = document.getElementById('output-3-4');

fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => {
        // Verifica si la respuesta fue exitosa (código de estado 200-299)
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json(); // Parsea el cuerpo de la respuesta como JSON
    })
    .then(data => {
        // Muestra los datos obtenidos en el HTML y la consola
        output3_4.innerHTML = `
            <h3>Post ID: ${data.id}</h3>
            <h4>Título: ${data.title}</h4>
            <p><strong>Cuerpo:</strong> ${data.body}</p>
        `;
        console.log("3.4 Fetch: Datos obtenidos de JSONPlaceholder:", data);
    })
    .catch(error => {
        // Manejo de errores de la solicitud o del procesamiento
        output3_4.innerHTML = `<p style="color: red;">Error al obtener los datos: ${error.message}</p>`;
        console.error("3.4 Fetch: Error en la solicitud fetch:", error);
    });
console.log("3.4 Fetch: Solicitud fetch iniciada para el post 1.");


// =============================================================================
// TEMA: 3.5 FormData — 20/05/2024
// Demostración de cómo crear y usar FormData para enviar datos,
// simulando un formulario.
// =============================================================================
const output3_5 = document.getElementById('output-3-5');

function sendFormData() {
    const formData = new FormData();
    formData.append('username', 'usuarioDemo');
    formData.append('email', 'demo@example.com');
    formData.append('message', 'Este es un mensaje de prueba con FormData.');
    formData.append('id', 123); // También se pueden añadir números

    // Simular un archivo (aunque no se envía un archivo real aquí)
    const file = new File(["contenido de archivo"], "archivo.txt", { type: "text/plain" });
    formData.append('uploadFile', file);

    console.log("3.5 FormData: Creando FormData:");
    // Iterar y ver el contenido de FormData (solo para depuración)
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }

    // Usar Fetch para enviar FormData (simulación a un endpoint de prueba)
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: formData // Fetch puede enviar FormData directamente
    })
    .then(response => response.json())
    .then(data => {
        output3_5.innerHTML = `
            <p><strong>Datos enviados exitosamente (simulado):</strong></p>
            <pre>${JSON.stringify(data, null, 2)}</pre>
            <p>Revisa la pestaña 'Network' en F12 para ver la carga útil de la solicitud.</p>
        `;
        console.log("3.5 FormData: Respuesta del servidor tras enviar FormData:", data);
    })
    .catch(error => {
        output3_5.innerHTML = `<p style="color: red;">Error al enviar FormData: ${error.message}</p>`;
        console.error("3.5 FormData: Error al enviar la solicitud:", error);
    });
}
// La función `sendFormData()` se llama desde el botón en index.html


// =============================================================================
// TEMA: 3.6 Fetch: Progreso de la descarga — 20/05/2024
// Muestra cómo monitorear el progreso de una descarga de archivos grandes
// usando response.body.getReader() y ReadableStream.
// =============================================================================
const progress3_6 = document.getElementById('progress-3-6');
const progressbar3_6 = document.getElementById('progressbar-3-6');
const output3_6 = document.getElementById('output-3-6');

async function downloadWithProgress() {
    output3_6.innerHTML = '<p>Iniciando descarga...</p>';
    progress3_6.textContent = '0%';
    progressbar3_6.value = 0;

    try {
        // Usamos un archivo de prueba grande (simulado) para ver el progreso.
        // Un archivo real sería mejor aquí.
        const response = await fetch('https://httpbin.org/bytes/100000', { // Archivo de 100KB
            headers: {
                // Solo para demostración, no es siempre necesario
                'Content-Type': 'application/octet-stream'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const contentLength = response.headers.get('content-length');
        if (!contentLength) {
            output3_6.innerHTML += '<p style="color: orange;">No se pudo obtener el tamaño total del archivo para el progreso.</p>';
            console.warn("3.6 Progreso de descarga: No se pudo obtener Content-Length.");
            // Si no hay Content-Length, el progreso exacto es difícil de calcular.
            // Aún se puede descargar el archivo, pero sin barra de progreso.
            const blob = await response.blob();
            output3_6.innerHTML += `<p>Archivo descargado (tamaño: ${blob.size} bytes), sin progreso visible.</p>`;
            return;
        }

        const total = parseInt(contentLength, 10);
        let loaded = 0;

        const reader = response.body.getReader();

        // Creamos un stream para manejar los chunks de datos
        const stream = new ReadableStream({
            async start(controller) {
                while (true) {
                    const { done, value } = await reader.read();

                    if (done) {
                        break; // Descarga completa
                    }

                    loaded += value.length; // Sumar el tamaño del chunk
                    const percent = Math.round((loaded / total) * 100);

                    progress3_6.textContent = `${percent}%`;
                    progressbar3_6.value = percent;
                    output3_6.innerHTML = `<p>Descargado: ${loaded} de ${total} bytes (${percent}%)</p>`;

                    controller.enqueue(value); // Pasar el chunk al stream
                }

                controller.close(); // Cerrar el stream
                reader.releaseLock();
                output3_6.innerHTML += '<p>¡Descarga completada!</p>';
                console.log("3.6 Progreso de descarga: Descarga finalizada.");
            }
        });

        // Opcional: convertir el stream a un Blob si necesitas el archivo completo
        // const responseBlob = await new Response(stream).blob();
        // console.log("3.6 Progreso de descarga: Archivo como Blob:", responseBlob);

    } catch (error) {
        output3_6.innerHTML = `<p style="color: red;">Error en la descarga: ${error.message}</p>`;
        console.error("3.6 Progreso de descarga: Error durante la descarga:", error);
    }
}
// Llamar a la función al cargar la página o con un evento si es necesario
// downloadWithProgress(); // Se puede llamar automáticamente si se desea

output3_6.innerHTML = '<p>Presiona F12 y ve a la consola para ver el progreso detallado. Recargando la página, la descarga iniciará automáticamente.</p>';
downloadWithProgress(); // Se inicia automáticamente al cargar la página para la demostración.


// =============================================================================
// TEMA: 3.7 Fetch: Abort — 20/05/2024
// Demostración de cómo usar AbortController para cancelar una solicitud fetch.
// =============================================================================
const output3_7 = document.getElementById('output-3-7');
let abortController = null; // Variable para almacenar el controlador de aborto

function startAbortableFetch() {
    if (abortController) {
        // Si ya hay una solicitud en curso, la cancelamos primero
        abortController.abort();
        console.warn("3.7 Fetch Abort: Una solicitud anterior fue abortada para iniciar una nueva.");
        output3_7.innerHTML += `<p style="color: orange;">Solicitud anterior cancelada.</p>`;
    }

    abortController = new AbortController();
    const signal = abortController.signal;

    output3_7.innerHTML = '<p>Iniciando fetch abortable (simulando una operación larga)...</p>';
    console.log("3.7 Fetch Abort: Iniciando solicitud fetch que puede ser abortada.");

    // Usamos un endpoint que simula un retraso de 5 segundos
    fetch('https://httpbin.org/delay/5', { signal })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            output3_7.innerHTML = `<p style="color: green;">¡Fetch completado! Datos: ${JSON.stringify(data)}</p>`;
            console.log("3.7 Fetch Abort: Solicitud completada exitosamente.", data);
            abortController = null; // Limpiar el controlador después de completarse
        })
        .catch(error => {
            if (error.name === 'AbortError') {
                output3_7.innerHTML = '<p style="color: orange;">Fetch fue cancelado por el usuario.</p>';
                console.warn("3.7 Fetch Abort: La solicitud fue abortada.");
            } else {
                output3_7.innerHTML = `<p style="color: red;">Error en el fetch: ${error.message}</p>`;
                console.error("3.7 Fetch Abort: Error inesperado:", error);
            }
            abortController = null; // Limpiar el controlador en caso de error o aborto
        });
}

function abortFetch() {
    if (abortController) {
        abortController.abort();
        console.log("3.7 Fetch Abort: Se ha enviado la señal de aborto.");
        // El catch del fetch manejará el AbortError
    } else {
        output3_7.innerHTML = '<p style="color: gray;">No hay ninguna solicitud fetch en curso para cancelar.</p>';
        console.log("3.7 Fetch Abort: No hay AbortController activo para cancelar.");
    }
}
// Las funciones `startAbortableFetch()` y `abortFetch()` se llaman desde botones en index.html


// =============================================================================
// TEMA: 3.8 Fetch: Cross-Origin Requests (CORS) — 20/05/2024
// Este bloque explica y demuestra el concepto de CORS (Cross-Origin Resource Sharing).
// Se intenta hacer una solicitud a una API que *sí* permite CORS para mostrar un ejemplo funcional.
// =============================================================================
const corsOutput = document.getElementById('cors-output');

function fetchCORSData() {
    corsOutput.innerHTML = 'Intentando obtener datos de origen cruzado...';
    console.log("3.8 Fetch CORS: Intentando solicitud a una API que permite CORS.");

    // Usamos una API pública que generalmente tiene CORS habilitado para GET
    fetch('https://api.github.com/users/octocat')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            corsOutput.innerHTML = `
                <p><strong>Datos obtenidos (CORS):</strong></p>
                <p>Nombre: ${data.name || 'N/A'}</p>
                <p>Empresa: ${data.company || 'N/A'}</p>
                <p>URL del perfil: <a href="${data.html_url}" target="_blank">${data.html_url}</a></p>
            `;
            console.log("3.8 Fetch CORS: Datos de origen cruzado recibidos:", data);
        })
        .catch(error => {
            corsOutput.innerHTML = `<p style="color: red;">Error en la solicitud CORS: ${error.message}.<br>
                                    Si ves un error de CORS aquí, asegúrate de que la API permite solicitudes de tu origen.
                                    En este caso, api.github.com debería funcionar.</p>`;
            console.error("3.8 Fetch CORS: Error durante la solicitud CORS:", error);
        });
}
// `fetchCORSData()` se llama desde un botón en index.html


// =============================================================================
// TEMA: 3.9 Fetch API (Conceptos adicionales) — 20/05/2024
// Este bloque se enfoca en los conceptos fundamentales de la Fetch API,
// más allá de solo hacer una solicitud GET simple.
// =============================================================================
const output3_9 = document.getElementById('output-3-9');

// Concepto de Request
const request = new Request('https://jsonplaceholder.typicode.com/todos/1', {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    cache: 'no-cache' // Evita la caché para esta solicitud
});

console.log("3.9 Fetch API: Objeto Request creado:", request);
output3_9.innerHTML += `<p>Se ha creado un objeto <code>Request</code> personalizado para una solicitud GET.</p>`;

// Concepto de Response (cuando ya se ha recibido la respuesta)
fetch(request)
    .then(response => {
        console.log("3.9 Fetch API: Objeto Response recibido:", response);
        output3_9.innerHTML += `<p>Después de una solicitud, se recibe un objeto <code>Response</code>.</p>`;
        output3_9.innerHTML += `<ul>
            <li>URL de la respuesta: ${response.url}</li>
            <li>Status de la respuesta: ${response.status} (${response.statusText})</li>
            <li>Tipo de respuesta: ${response.type}</li>
        </ul>`;
        return response.json();
    })
    .then(data => {
        console.log("3.9 Fetch API: Datos parseados de la respuesta:", data);
        output3_9.innerHTML += `<p>Datos de ejemplo de la respuesta: Título: <em>${data.title}</em></p>`;
    })
    .catch(error => {
        console.error("3.9 Fetch API: Error en conceptos adicionales:", error);
        output3_9.innerHTML += `<p style="color: red;">Error en la demostración Fetch API: ${error.message}</p>`;
    });


// =============================================================================
// TEMA: 3.10 Objetos URL — 20/05/2024
// Demostración de cómo usar la interfaz URL para parsear, manipular y construir URLs.
// =============================================================================
const output3_10 = document.getElementById('output-3-10');

// Crear un objeto URL a partir de una cadena
const myUrlString = 'https://www.example.com:8080/path/to/resource?name=john&age=30#section-1';
const url = new URL(myUrlString);

console.log("3.10 Objetos URL: URL original:", myUrlString);
output3_10.innerHTML += `<p><strong>URL original:</strong> <code>${myUrlString}</code></p>`;

// Acceder a las propiedades de la URL
output3_10.innerHTML += `<ul>
    <li><strong>href:</strong> ${url.href} (URL completa)</li>
    <li><strong>protocol:</strong> ${url.protocol} (ej. "https:")</li>
    <li><strong>host:</strong> ${url.host} (dominio y puerto, ej. "www.example.com:8080")</li>
    <li><strong>hostname:</strong> ${url.hostname} (solo dominio, ej. "www.example.com")</li>
    <li><strong>port:</strong> ${url.port} (puerto, ej. "8080")</li>
    <li><strong>pathname:</strong> ${url.pathname} (ruta, ej. "/path/to/resource")</li>
    <li><strong>search:</strong> ${url.search} (cadena de consulta, ej. "?name=john&age=30")</li>
    <li><strong>hash:</strong> ${url.hash} (fragmento, ej. "#section-1")</li>
</ul>`;

console.log("3.10 Objetos URL: Protocolo:", url.protocol);
console.log("3.10 Objetos URL: Hostname:", url.hostname);
console.log("3.10 Objetos URL: Parámetros de búsqueda:", url.searchParams.get('name'));

// Modificar la URL
url.searchParams.set('city', 'NewYork'); // Añadir o modificar un parámetro
url.pathname = '/new/path'; // Cambiar la ruta
url.hash = '#new-section'; // Cambiar el fragmento

console.log("3.10 Objetos URL: URL modificada:", url.href);
// output3_10.innerHTML += `<p><strong>URL