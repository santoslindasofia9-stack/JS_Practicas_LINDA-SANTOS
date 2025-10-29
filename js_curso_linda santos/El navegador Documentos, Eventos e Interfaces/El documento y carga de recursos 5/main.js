// main.js

// TEMA: 5.1 Página: DOMContentLoaded, load, beforeunload, unload — 02/05/2024
// Este bloque explora los diferentes eventos del ciclo de vida de un documento HTML
// y cómo podemos interactuar con ellos en JavaScript.

document.addEventListener('DOMContentLoaded', () => {
    // DOMContentLoaded: Este evento se dispara cuando el navegador ha cargado
    // completamente el HTML y ha construido el árbol DOM, pero antes de que
    // hojas de estilo e imágenes terminen de cargar.
    // Aprendí: Es ideal para inicializar la funcionalidad de la interfaz de usuario
    // que no depende de la carga completa de todos los recursos externos.
    const output51 = document.getElementById('output-5-1');
    if (output51) {
        output51.innerHTML += `<p><strong>DOMContentLoaded</strong>: El DOM está listo. ${new Date().toLocaleTimeString()}</p>`;
    }
    console.log('5.1 DOMContentLoaded: El DOM ha sido completamente cargado.');
});

window.addEventListener('load', () => {
    // load: Este evento se dispara cuando la página entera ha cargado,
    // incluyendo todos los recursos como imágenes, hojas de estilo, scripts, etc.
    // Aprendí: Es útil para tareas que requieren que todos los recursos estén disponibles,
    // como ajustar el tamaño de imágenes o hacer cálculos basados en elementos gráficos.
    const output51 = document.getElementById('output-5-1');
    if (output51) {
        output51.innerHTML += `<p><strong>load</strong>: Todos los recursos han cargado. ${new Date().toLocaleTimeString()}</p>`;
    }
    console.log('5.1 Load: Todos los recursos de la página (imágenes, CSS, etc.) han terminado de cargar.');
});

window.addEventListener('beforeunload', (event) => {
    // beforeunload: Este evento se dispara justo antes de que el usuario abandone la página,
    // ya sea cerrando la pestaña, navegando a otra URL, etc. Permite al usuario
    // confirmar si realmente desea salir.
    // Aprendí: Es útil para advertir al usuario si tiene cambios no guardados,
    // aunque la cadena de mensaje no puede ser personalizada por seguridad en navegadores modernos.
    const message = '¡Tienes cambios sin guardar! ¿Estás seguro de que quieres salir?';
    event.returnValue = message; // Estándar para mostrar el mensaje de confirmación
    return message; // Para navegadores más antiguos
});

window.addEventListener('unload', () => {
    // unload: Este evento se dispara cuando el documento o un recurso está a punto
    // de ser descargado. Es menos fiable que 'beforeunload' para guardar datos,
    // ya que no hay garantía de que el código se ejecute completamente.
    // Aprendí: Es mejor usarlo para limpiar recursos, como cerrar conexiones WebSockets,
    // pero no para guardar datos críticos del usuario, ya que el navegador podría abortar
    // la ejecución en cualquier momento.
    console.log('5.1 Unload: La página está a punto de ser descargada.');
    // Aquí podrías enviar datos al servidor, pero no hay garantía de que se complete.
});


// TEMA: 5.2 Scripts: async, defer — 02/05/2024
// Este bloque demuestra cómo los atributos 'async' y 'defer' en la etiqueta <script>
// afectan la carga y ejecución de archivos JavaScript.

// Ya hemos incluido scripts con 'async' y 'defer' directamente en index.html para una mejor demostración.
// main.js está cargado con `defer`.
// async-script.js (que crearé a continuación) está cargado con `async`.

console.log('5.2 main.js (defer): Se está ejecutando main.js.');
// Aprendí:
// - **Normal (sin async/defer):** El navegador pausa el parsing del HTML, descarga el script, lo ejecuta y luego reanuda el parsing. Esto bloquea el renderizado.
// - **defer:** El navegador descarga el script en paralelo con el parsing del HTML y lo ejecuta solo después de que el HTML ha sido completamente parseado, pero antes del evento `DOMContentLoaded`. Los scripts `defer` se ejecutan en el orden en que aparecen en el HTML. Ideal para scripts que dependen del DOM pero no deben bloquearlo.
// - **async:** El navegador descarga el script en paralelo con el parsing del HTML y lo ejecuta tan pronto como esté disponible. No bloquea el parsing del HTML y se ejecuta de forma independiente. Los scripts `async` no garantizan un orden de ejecución (el que termina de descargar primero se ejecuta primero). Ideal para scripts independientes, como analíticas.
// Para ver la diferencia, abre las Herramientas de Desarrollador (F12) en la pestaña 'Network' y 'Console'.
// Observa el orden de los console.log y cómo se cargan los scripts.

const output52 = document.getElementById('output-5-2');
if (output52) {
    output52.innerHTML += `<p><strong>main.js (defer)</strong>: Ejecutado. Se descargó en paralelo y se ejecutó después del parsing del HTML. ${new Date().toLocaleTimeString()}</p>`;
}


// TEMA: 5.3 Carga de recursos: onload y onerror — 02/05/2024
// Este bloque ilustra cómo manejar la carga exitosa (onload) y los errores (onerror)
// al cargar recursos externos como imágenes o scripts de forma dinámica.

const imgElement = document.getElementById('test-image');
const imageStatus = document.getElementById('image-status');
const scriptStatus = document.getElementById('script-status');

// Cargar una imagen y manejar su estado
if (imgElement && imageStatus) {
    imgElement.addEventListener('load', () => {
        // load: Se dispara cuando la imagen se ha cargado correctamente.
        // Aprendí: Útil para mostrar la imagen una vez que esté lista o para
        // realizar acciones después de su carga exitosa.
        imageStatus.textContent = `La imagen ha cargado correctamente (${imgElement.src}). ${new Date().toLocaleTimeString()}`;
        imgElement.style.display = 'block'; // Mostrar la imagen
        console.log('5.3 Imagen cargada con éxito.');
    });

    imgElement.addEventListener('error', () => {
        // error: Se dispara si ocurre un problema al cargar la imagen (ej. URL incorrecta).
        // Aprendí: Es crucial para proporcionar retroalimentación al usuario si un recurso falla.
        imageStatus.textContent = `¡Error al cargar la imagen! Revise la URL o la conexión. ${new Date().toLocaleTimeString()}`;
        imgElement.style.display = 'none'; // Asegurarse de que no se muestre una imagen rota
        console.error('5.3 Error al cargar la imagen.');
    });

    // Intentamos cargar una imagen de ejemplo. Puedes cambiarla por una que exista o no.
    imgElement.src = 'https://picsum.photos/200/300'; // Imagen que debería cargar correctamente
    // imgElement.src = 'https://bad.url/nonexistent-image.jpg'; // Descomenta para probar el error
}

// Cargar un script dinámicamente y manejar su estado
if (scriptStatus) {
    const dynamicScript = document.createElement('script');
    dynamicScript.src = 'dynamic-script.js'; // Este script se creará a continuación
    // dynamicScript.src = 'nonexistent-dynamic-script.js'; // Descomenta para probar el error

    dynamicScript.onload = () => {
        // onload: Se dispara cuando el script se ha cargado y ejecutado con éxito.
        // Aprendí: Permite cargar scripts bajo demanda sin bloquear el renderizado inicial
        // y reaccionar una vez que su funcionalidad esté disponible.
        scriptStatus.textContent = `Script dinámico "${dynamicScript.src}" cargado y ejecutado. ${new Date().toLocaleTimeString()}`;
        console.log('5.3 Script dinámico cargado y ejecutado.');
        // Puedes llamar a funciones definidas en dynamic-script.js aquí
        if (typeof dynamicScriptFunction === 'function') {
            dynamicScriptFunction();
        }
    };

    dynamicScript.onerror = () => {
        // onerror: Se dispara si hay un problema al cargar el script.
        // Aprendí: Es vital para la robustez de la aplicación, para manejar fallos
        // de carga de librerías o módulos externos y evitar errores en cascada.
        scriptStatus.textContent = `¡Error al cargar el script dinámico "${dynamicScript.src}"! ${new Date().toLocaleTimeString()}`;
        console.error('5.3 Error al cargar el script dinámico.');
    };

    document.head.appendChild(dynamicScript); // Añadir el script al DOM para que empiece a cargar
}

// Para la demostración de 5.2 (async/defer), necesitamos un script async.
// Creamos un archivo `async-script.js` con el siguiente contenido:
// console.log('5.2 async-script.js: ¡Este script es asíncrono y se ejecuta cuando está listo!');
// const output52 = document.getElementById('output-5-2');
// if (output52) {
//     output52.innerHTML += `<p><strong>async-script.js (async)</strong>: Ejecutado. Se descargó en paralelo y se ejecutó tan pronto como estuvo disponible. ${new Date().toLocaleTimeString()}</p>`;
// }

// Y para la demostración de 5.3 (scripts dinámicos), necesitamos un script `dynamic-script.js`.
// Creamos un archivo `dynamic-script.js` con el siguiente contenido:
// console.log('5.3 dynamic-script.js: ¡Soy un script cargado dinámicamente!');
// function dynamicScriptFunction() {
//     console.log('5.3 Función de script dinámico ejecutada.');
// }
// const output53 = document.getElementById('output-5-3');
// if (output53) {
//     output53.innerHTML += `<p><strong>dynamic-script.js</strong>: Contenido del script dinámico ejecutado internamente. ${new Date().toLocaleTimeString()}</p>`;
// }