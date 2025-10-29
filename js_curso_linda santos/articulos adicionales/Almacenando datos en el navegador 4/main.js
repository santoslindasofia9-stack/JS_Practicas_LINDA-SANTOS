// main.js - Código del curso JavaScript.info (español)

// ===================================================================================
// TEMA: 4.1 Cookies, document.cookie — 20/05/2024
// Este bloque explora cómo trabajar con cookies en el navegador usando document.cookie.
// Las cookies son pequeños fragmentos de datos que el servidor envía al navegador y
// que este almacena. Son útiles para mantener el estado de la sesión, personalización,
// seguimiento de usuarios, etc.
// Aprendimos a establecer, obtener y eliminar cookies.
// ===================================================================================

/**
 * Establece una cookie con un nombre, valor y duración específicos.
 * @param {string} name - El nombre de la cookie.
 * @param {string} value - El valor de la cookie.
 * @param {number} days - El número de días que la cookie será válida.
 */
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
    console.log(`Cookie '${name}' establecida con valor '${value}' que expira en ${days} días.`);
    document.getElementById('cookies-output').innerText = `Cookie '${name}' establecida.`;
}

/**
 * Obtiene el valor de una cookie por su nombre.
 * @param {string} name - El nombre de la cookie a obtener.
 * @returns {string | null} El valor de la cookie o null si no se encuentra.
 */
function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

/**
 * Elimina una cookie por su nombre.
 * Para eliminar una cookie, la establecemos con una fecha de expiración en el pasado.
 * @param {string} name - El nombre de la cookie a eliminar.
 */
function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    console.log(`Cookie '${name}' eliminada.`);
    document.getElementById('cookies-output').innerText = `Cookie '${name}' eliminada.`;
}

// Funciones para los botones en el HTML
function setCookieExample() {
    setCookie("miNombre", "JuanPerez", 7);
}

function getCookieExample() {
    const username = getCookie("miNombre");
    const outputDiv = document.getElementById('cookies-output');
    if (username) {
        outputDiv.innerText = `Valor de la cookie 'miNombre': ${username}`;
        console.log(`Valor de la cookie 'miNombre': ${username}`);
    } else {
        outputDiv.innerText = "La cookie 'miNombre' no existe.";
        console.log("La cookie 'miNombre' no existe.");
    }
}

function deleteCookieExample() {
    deleteCookie("miNombre");
}


// ===================================================================================
// TEMA: 4.2 LocalStorage, sessionStorage — 20/05/2024
// Este bloque se enfoca en el almacenamiento web (Web Storage), que incluye LocalStorage
// y SessionStorage. Estas APIs permiten almacenar datos de forma clave-valor en el
// navegador del cliente de una forma más sencilla y con mayor capacidad que las cookies.
//
// LocalStorage: Los datos almacenados persisten incluso después de cerrar el navegador
// y la pestaña, y no tienen fecha de expiración. Son accesibles por el mismo origen.
//
// SessionStorage: Los datos se almacenan solo durante la sesión de la pestaña actual.
// Se eliminan cuando la pestaña o el navegador se cierran.
// Aprendimos a guardar, cargar y eliminar datos en ambos tipos de almacenamiento.
// ===================================================================================

// --- Ejemplos con LocalStorage ---

function setLocalStorageExample() {
    const input = document.getElementById('localStorageInput');
    const value = input.value || "Dato por defecto de LocalStorage";
    localStorage.setItem("miDatoLocal", value);
    console.log(`LocalStorage: 'miDatoLocal' guardado con valor '${value}'.`);
    document.getElementById('localStorage-output').innerText = `LocalStorage: Guardado '${value}'`;
    input.value = ''; // Limpiar input
}

function getLocalStorageExample() {
    const data = localStorage.getItem("miDatoLocal");
    const outputDiv = document.getElementById('localStorage-output');
    if (data) {
        outputDiv.innerText = `LocalStorage: Valor de 'miDatoLocal': ${data}`;
        console.log(`LocalStorage: Valor de 'miDatoLocal': ${data}`);
    } else {
        outputDiv.innerText = "LocalStorage: 'miDatoLocal' no encontrado.";
        console.log("LocalStorage: 'miDatoLocal' no encontrado.");
    }
}

function removeLocalStorageExample() {
    localStorage.removeItem("miDatoLocal");
    console.log("LocalStorage: 'miDatoLocal' eliminado.");
    document.getElementById('localStorage-output').innerText = "LocalStorage: 'miDatoLocal' eliminado.";
}

// --- Ejemplos con SessionStorage ---

function setSessionStorageExample() {
    const input = document.getElementById('sessionStorageInput');
    const value = input.value || "Dato por defecto de SessionStorage";
    sessionStorage.setItem("miDatoSesion", value);
    console.log(`SessionStorage: 'miDatoSesion' guardado con valor '${value}'.`);
    document.getElementById('sessionStorage-output').innerText = `SessionStorage: Guardado '${value}'`;
    input.value = ''; // Limpiar input
}

function getSessionStorageExample() {
    const data = sessionStorage.getItem("miDatoSesion");
    const outputDiv = document.getElementById('sessionStorage-output');
    if (data) {
        outputDiv.innerText = `SessionStorage: Valor de 'miDatoSesion': ${data}`;
        console.log(`SessionStorage: Valor de 'miDatoSesion': ${data}`);
    } else {
        outputDiv.innerText = "SessionStorage: 'miDatoSesion' no encontrado.";
        console.log("SessionStorage: 'miDatoSesion' no encontrado.");
    }
}

function removeSessionStorageExample() {
    sessionStorage.removeItem("miDatoSesion");
    console.log("SessionStorage: 'miDatoSesion' eliminado.");
    document.getElementById('sessionStorage-output').innerText = "SessionStorage: 'miDatoSesion' eliminado.";
}


// ===================================================================================
// TEMA: 4.3 IndexedDB — 20/05/2024
// Este bloque introduce IndexedDB, una base de datos de objetos NoSQL de bajo nivel
// integrada en el navegador. Es mucho más potente y compleja que LocalStorage o
// SessionStorage, ideal para almacenar grandes cantidades de datos estructurados
// y realizar operaciones transaccionales.
// Aprendimos los conceptos básicos de abrir una base de datos, crear un almacén
// de objetos y realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar).
// ===================================================================================

let db;
const dbName = "miBaseDeDatos";
const dbVersion = 1;
const storeName = "misObjetos";

/**
 * Abre o crea una base de datos IndexedDB.
 */
function openIndexedDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(dbName, dbVersion);

        request.onerror = (event) => {
            console.error("IndexedDB error:", event.target.errorCode);
            document.getElementById('indexedDb-output').innerText = `Error al abrir IndexedDB: ${event.target.errorCode}`;
            reject(event.target.errorCode);
        };

        request.onsuccess = (event) => {
            db = event.target.result;
            console.log("IndexedDB abierta exitosamente.");
            document.getElementById('indexedDb-output').innerText = "IndexedDB abierta.";
            resolve(db);
        };

        request.onupgradeneeded = (event) => {
            const dbUpgrade = event.target.result;
            // Solo creamos el almacén de objetos si no existe
            if (!dbUpgrade.objectStoreNames.contains(storeName)) {
                const objectStore = dbUpgrade.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
                // Puedes crear índices aquí si los necesitas
                // objectStore.createIndex("nombre", "nombre", { unique: false });
                console.log(`Object store '${storeName}' creado.`);
            }
        };
    });
}

// Asegurarse de que la base de datos se abre al cargar la página
window.addEventListener('load', () => {
    openIndexedDB().catch(error => console.error("Fallo al inicializar IndexedDB:", error));
});


/**
 * Añade un dato a la base de datos IndexedDB.
 */
function addIndexedDbData() {
    if (!db) {
        document.getElementById('indexedDb-output').innerText = "IndexedDB no está lista. Intente de nuevo.";
        return;
    }

    const key = document.getElementById('indexedDbKey').value;
    const value = document.getElementById('indexedDbValue').value;

    if (!key || !value) {
        document.getElementById('indexedDb-output').innerText = "Por favor, ingresa una clave y un valor para IndexedDB.";
        return;
    }

    const transaction = db.transaction([storeName], "readwrite");
    const objectStore = transaction.objectStore(storeName);
    const data = { id: key, value: value, timestamp: new Date() };

    const request = objectStore.add(data);

    request.onsuccess = () => {
        console.log(`Dato '${value}' (clave: '${key}') añadido a IndexedDB.`);
        document.getElementById('indexedDb-output').innerText = `IndexedDB: Añadido { clave: ${key}, valor: ${value} }`;
        document.getElementById('indexedDbKey').value = '';
        document.getElementById('indexedDbValue').value = '';
    };

    request.onerror = (event) => {
        console.error("Error al añadir dato a IndexedDB:", event.target.error);
        document.getElementById('indexedDb-output').innerText = `Error al añadir: ${event.target.error}`;
    };
}

/**
 * Obtiene un dato de la base de datos IndexedDB por su clave.
 */
function getIndexedDbData() {
    if (!db) {
        document.getElementById('indexedDb-output').innerText = "IndexedDB no está lista. Intente de nuevo.";
        return;
    }

    const key = document.getElementById('indexedDbKey').value;
    if (!key) {
        document.getElementById('indexedDb-output').innerText = "Por favor, ingresa la clave para buscar en IndexedDB.";
        return;
    }

    const transaction = db.transaction([storeName], "readonly");
    const objectStore = transaction.objectStore(storeName);
    const request = objectStore.get(key);

    request.onsuccess = (event) => {
        const data = event.target.result;
        if (data) {
            console.log(`Dato de IndexedDB (clave: '${key}'):`, data);
            document.getElementById('indexedDb-output').innerText = `IndexedDB: Encontrado { clave: ${data.id}, valor: ${data.value} }`;
        } else {
            console.log(`Dato con clave '${key}' no encontrado en IndexedDB.`);
            document.getElementById('indexedDb-output').innerText = `IndexedDB: Clave '${key}' no encontrada.`;
        }
    };

    request.onerror = (event) => {
        console.error("Error al obtener dato de IndexedDB:", event.target.error);
        document.getElementById('indexedDb-output').innerText = `Error al obtener: ${event.target.error}`;
    };
}

/**
 * Elimina un dato de la base de datos IndexedDB por su clave.
 */
function deleteIndexedDbData() {
    if (!db) {
        document.getElementById('indexedDb-output').innerText = "IndexedDB no está lista. Intente de nuevo.";
        return;
    }

    const key = document.getElementById('indexedDbKey').value;
    if (!key) {
        document.getElementById('indexedDb-output').innerText = "Por favor, ingresa la clave para eliminar de IndexedDB.";
        return;
    }

    const transaction = db.transaction([storeName], "readwrite");
    const objectStore = transaction.objectStore(storeName);
    const request = objectStore.delete(key);

    request.onsuccess = () => {
        console.log(`Dato con clave '${key}' eliminado de IndexedDB.`);
        document.getElementById('indexedDb-output').innerText = `IndexedDB: Clave '${key}' eliminada.`;
        document.getElementById('indexedDbKey').value = '';
        document.getElementById('indexedDbValue').value = '';
    };

    request.onerror = (event) => {
        console.error("Error al eliminar dato de IndexedDB:", event.target.error);
        document.getElementById('indexedDb-output').innerText = `Error al eliminar: ${event.target.error}`;
    };
}

// ===================================================================================
// TEMA: Depuración en el navegador — 20/05/2024
// Este bloque demuestra el uso de la consola del navegador para depuración.
// La consola es una herramienta esencial para los desarrolladores, permitiendo
// ver mensajes de log, errores, advertencias, inspeccionar variables y ejecutar
// código JavaScript en tiempo real.
// Aprendimos a usar `console.log()` para imprimir mensajes y valores de variables.
// ===================================================================================

function runConsoleLogExample() {
    console.log("-----------------------------------------");
    console.log("TEMA: Depuración en el navegador (F12)");
    console.log("Este es un mensaje de información en la consola.");

    let userName = "Alice";
    console.log("El valor de la variable userName es:", userName);

    let age = 30;
    console.warn("Advertencia: La edad puede ser sensible. Edad:", age); // console.warn para advertencias
    console.error("Error simulado: Algo salió mal en la función X."); // console.error para errores

    const obj = { id: 1, name: "Test Object" };
    console.log("Objeto para inspeccionar:", obj);
    console.table([
        { id: 1, name: "Item A", price: 10 },
        { id: 2, name: "Item B", price: 20 }
    ]); // console.table para datos tabulares

    console.log("Fin de la demostración de depuración.");
    console.log("-----------------------------------------");
    alert("Revisa la consola de tu navegador (presiona F12 y ve a la pestaña 'Console') para ver los mensajes de depuración.");
}


// ===================================================================================
// TEMA: Estilo de codificación — 20/05/2024
// Este bloque no contiene código ejecutable, sino que se refiere a las buenas prácticas
// de escritura de código. Un buen estilo de codificación mejora la legibilidad,
// facilita el mantenimiento y la colaboración en proyectos.
// Principios clave incluyen:
// - **Indentación consistente:** Usar 2 o 4 espacios uniformemente.
// - **Nombres de variables descriptivos:** Elegir nombres que indiquen el propósito.
// - **Espacios alrededor de operadores y después de comas:** `a + b`, `func(arg1, arg2)`.
// - **Saltos de línea lógicos:** Después de llaves `{}` y entre bloques de código.
// - **Evitar líneas muy largas:** Limitar la longitud de las líneas.
// - **Uso de punto y coma:** Consistente, aunque JS lo infiera, es buena práctica.
// Los ejemplos se pueden ver directamente en el HTML y en la estructura general de este archivo `main.js`.
// ===================================================================================
// Ver el <pre><code> en index.html para un ejemplo visual.


// ===================================================================================
// TEMA: Comentarios — 20/05/2024
// Este bloque explica la importancia de los comentarios en el código JavaScript.
// Los comentarios son líneas de texto ignoradas por el intérprete de JS, utilizadas
// para hacer el código más comprensible para humanos.
// Tipos de comentarios:
// - **Comentarios de una sola línea:** `// Este es un comentario de una línea.`
// - **Comentarios de múltiples líneas:** `/* Este es un comentario
//                                            que abarca varias líneas. */`
// - **Comentarios de documentación (JSDoc):** `/** ... */` para describir funciones,
//   parámetros y valores de retorno, como los usados en este archivo.
// Aprendimos que los comentarios deben:
// - Explicar "por qué" se hace algo, no solo "qué" hace (el código ya lo muestra).
// - Ser concisos y claros.
// - Actualizarse si el código cambia.
// - No comentar código obvio.
// ¡Este archivo `main.js` es un excelente ejemplo de cómo usar comentarios!
// ===================================================================================