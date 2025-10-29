
// ==========================================================
// TEMA: 2.1 ArrayBuffer, arrays binarios — 01/01/2024
// ==========================================================
// Este bloque explora ArrayBuffer, la base para manipular datos binarios
// de bajo nivel en JavaScript, y sus vistas como Uint8Array.
// Un ArrayBuffer es un objeto que representa un búfer de datos binarios
// de longitud fija. No puedes manipular directamente el contenido de un
// ArrayBuffer; en su lugar, necesitas una "vista" como un TypedArray
// (ej. Uint8Array, Int16Array, Float32Array) para leer y escribir datos.

const output2_1 = document.getElementById('output-2-1');
const console2_1 = document.getElementById('console-2-1');
let consoleLog2_1 = "";

function appendConsole2_1(message) {
    consoleLog2_1 += message + "\n";
    console2_1.textContent = consoleLog2_1;
    console.log(message); // También lo mostramos en la consola real del navegador
}

appendConsole2_1("2.1 ArrayBuffer, arrays binarios:");

// 1. Creación de un ArrayBuffer
// Un ArrayBuffer de 16 bytes. Inicialmente contiene ceros.
const buffer = new ArrayBuffer(16);
appendConsole2_1(`Tamaño del ArrayBuffer: ${buffer.byteLength} bytes`);

// 2. Creación de una vista (TypedArray)
// Uint8Array ve el buffer como una secuencia de bytes de 8 bits sin signo.
const view = new Uint8Array(buffer);
appendConsole2_1(`Vista Uint8Array creada. Longitud: ${view.length}`);
appendConsole2_1(`Contenido inicial de la vista: ${view}`); // Mostrará 0,0,0...

// 3. Escribir datos en la vista
view[0] = 255; // El primer byte
view[1] = 128; // El segundo byte
view[5] = 64;  // Un byte más adelante
appendConsole2_1(`Contenido de la vista después de escribir: ${view}`);

// 4. Leer datos de la vista
appendConsole2_1(`Valor en la posición 0: ${view[0]}`);
appendConsole2_1(`Valor en la posición 1: ${view[1]}`);
appendConsole2_1(`Valor en la posición 5: ${view[5]}`);

// 5. Creando diferentes vistas sobre el mismo ArrayBuffer
// Una vista de 16-bit enteros sin signo. Cada elemento ocupa 2 bytes.
const view16 = new Uint16Array(buffer);
appendConsole2_1(`\nVista Uint16Array sobre el mismo buffer. Longitud: ${view16.length}`);
// view16[0] abarcará view[0] y view[1].
// Si little-endian (común), view16[0] = view[1] * 256 + view[0] = 128 * 256 + 255 = 32768 + 255 = 33023
view16[0] = 33023; // Intentamos recrear el valor que esperamos de 255 y 128
appendConsole2_1(`Contenido de Uint16Array en la posición 0: ${view16[0]}`);
appendConsole2_1(`Contenido original de Uint8Array después de cambiar con Uint16Array: ${view}`); // Se ve cómo Uint8Array también cambia

// 6. DataView para control de endianness
// Permite leer y escribir cualquier tipo de dato en cualquier offset
// y especificar el endianness (orden de bytes).
const dataView = new DataView(buffer);
appendConsole2_1(`\nDataView sobre el mismo buffer.`);
// Leer el primer entero de 16 bits como little-endian
const val16LE = dataView.getUint16(0, true); // true para little-endian
appendConsole2_1(`Valor Uint16 (little-endian) en offset 0: ${val16LE}`);
// Escribir un nuevo valor como big-endian
dataView.setUint16(2, 512, false); // offset 2, valor 512, false para big-endian
appendConsole2_1(`Contenido de Uint8Array después de escribir con DataView: ${view}`);

// Aprendizaje: ArrayBuffer es la "memoria cruda", mientras que los TypedArray (como Uint8Array)
// y DataView son "filtros" o "intérpretes" para acceder y manipular esos datos binarios
// de manera estructurada. Esto es fundamental para trabajar con archivos, imágenes, audio
// o cualquier dato que no sea texto simple.

output2_1.innerHTML = `
    <p>Se ha creado un <code>ArrayBuffer</code> de ${buffer.byteLength} bytes.</p>
    <p>Se ha utilizado un <code>Uint8Array</code> para manipular sus bytes.</p>
    <p>Valores iniciales escritos: <code>${view[0]}, ${view[1]}, ..., ${view[5]}</code>.</p>
    <p>Se demostró cómo diferentes vistas (<code>Uint8Array</code>, <code>Uint16Array</code>, <code>DataView</code>)
       pueden acceder y modificar el mismo <code>ArrayBuffer</code> subyacente, mostrando la manipulación
       de bytes a bajo nivel. Revisa la consola (F12) para ver el detalle de la ejecución.</p>
`;


// ==========================================================
// TEMA: 2.2 TextDecoder y TextEncoder — 01/01/2024
// ==========================================================
// Este bloque cubre TextDecoder y TextEncoder, APIs que permiten convertir
// entre strings de JavaScript (UTF-16) y secuencias de bytes (ArrayBuffer/Uint8Array)
// con diferentes codificaciones de texto (ej. UTF-8, Latin-1).
// Son esenciales para manejar datos de texto en formatos binarios, como leer/escribir
// archivos o enviar datos a través de la red.

const output2_2 = document.getElementById('output-2-2');
const console2_2 = document.getElementById('console-2-2');
let consoleLog2_2 = "";

function appendConsole2_2(message) {
    consoleLog2_2 += message + "\n";
    console2_2.textContent = consoleLog2_2;
    console.log(message);
}

appendConsole2_2("2.2 TextDecoder y TextEncoder:");

const textoOriginal = "¡Hola, mundo! 👋 Esto es un texto con acentos y emoji.";
appendConsole2_2(`Texto original: "${textoOriginal}"`);

// 1. TextEncoder: string -> bytes (Uint8Array)
// Por defecto, TextEncoder usa la codificación UTF-8.
const encoder = new TextEncoder();
const encodedBytes = encoder.encode(textoOriginal);
appendConsole2_2(`\nTexto codificado a bytes (Uint8Array - UTF-8):`);
appendConsole2_2(`Array de bytes: [${encodedBytes.join(', ')}]`);
appendConsole2_2(`Tamaño en bytes: ${encodedBytes.length}`);

// 2. TextDecoder: bytes (Uint8Array) -> string
// Se debe especificar la codificación que se usó para codificar los bytes.
// Si no se especifica, por defecto es UTF-8.
const decoder = new TextDecoder("utf-8"); // "utf-8" es la codificación estándar y más común.
const decodedText = decoder.decode(encodedBytes);
appendConsole2_2(`\nBytes decodificados a texto (UTF-8): "${decodedText}"`);

// 3. Demostración con otra codificación (ej. Latin-1 o ISO-8859-1)
// NOTA: TextEncoder solo soporta UTF-8. Para otras codificaciones,
// TextDecoder es el que las "entiende" al leer los bytes.
// Crearemos un Uint8Array manualmente para simular bytes de Latin-1.
const latin1Bytes = new Uint8Array([72, 111, 108, 225, 33]); // H, o, l, á (225 en Latin-1), !
const latin1Decoder = new TextDecoder("iso-8859-1");
const latin1DecodedText = latin1Decoder.decode(latin1Bytes);
appendConsole2_2(`\nBytes (simulados) decodificados como Latin-1: "${latin1DecodedText}"`);
appendConsole2_2(`Array de bytes Latin-1: [${latin1Bytes.join(', ')}]`);

// Ejemplo de lo que pasa si se usa la codificación incorrecta
const wrongDecoder = new TextDecoder("ascii"); // ASCII no soporta 'á' o emojis
const wrongDecodedText = wrongDecoder.decode(encodedBytes);
appendConsole2_2(`\nIntentando decodificar UTF-8 con ASCII: "${wrongDecodedText}" (verás caracteres incorrectos como �)`);

// Aprendizaje: TextEncoder y TextDecoder son fundamentales para la interoperabilidad.
// Permiten convertir entre la representación interna de texto de JavaScript (Unicode)
// y los formatos de bytes usados en archivos o la red, asegurando que los caracteres
// especiales, acentos y emojis se manejen correctamente a través de diferentes sistemas.

output2_2.innerHTML = `
    <p>Se ha codificado el texto: <code>"${textoOriginal}"</code> a <code>Uint8Array</code> usando <code>TextEncoder</code> (UTF-8).</p>
    <p>Luego se ha decodificado de nuevo usando <code>TextDecoder("utf-8")</code>, recuperando el texto original.</p>
    <p>Se demostró cómo especificar la codificación correcta es crucial para evitar caracteres corruptos (<code>�</code>).</p>
    <p>Revisa la consola (F12) para ver los arrays de bytes y los resultados detallados.</p>
`;


// ==========================================================
// TEMA: 2.3 Blob — 01/01/2024
// ==========================================================
// Este bloque introduce Blob (Binary Large Object), una interfaz que representa
// datos binarios inmutables y sin formato. Los Blobs pueden contener cualquier
// tipo de datos, como imágenes, archivos de audio/video o otros objetos binarios.
// Son ampliamente utilizados para manipular archivos en el lado del cliente,
// crear URLs para descargas o enviar datos a través de Fetch.

const output2_3 = document.getElementById('output-2-3');
const console2_3 = document.getElementById('console-2-3');
const downloadBlobButton = document.getElementById('downloadBlobButton');
let consoleLog2_3 = "";

function appendConsole2_3(message) {
    consoleLog2_3 += message + "\n";
    console2_3.textContent = consoleLog2_3;
    console.log(message);
}

appendConsole2_3("2.3 Blob:");

// 1. Creación de un Blob a partir de un Array de partes
// Las partes pueden ser strings, ArrayBuffers, TypedArrays o otros Blobs.
const partesTexto = [
    'Este es el primer segmento de texto.\n',
    'Y este es el segundo segmento.\n',
    new Uint8Array([72, 111, 108, 97]) // 'Hola' como bytes
];
const blobTexto = new Blob(partesTexto, { type: 'text/plain;charset=utf-8' });

appendConsole2_3(`Blob de texto creado. Tamaño: ${blobTexto.size} bytes.`);
appendConsole2_3(`Tipo de MIME: ${blobTexto.type}`);

// 2. Leer el contenido de un Blob (usando FileReader, aunque es del siguiente tema)
// Esto demuestra que el Blob realmente contiene los datos.
const readerBlobText = new FileReader();
readerBlobText.onload = function() {
    appendConsole2_3(`Contenido del Blob de texto leído: \n"${readerBlobText.result}"`);
};
readerBlobText.readAsText(blobTexto);

// 3. Creación de una URL de objeto (ObjectURL) para un Blob
// Una ObjectURL es un pseudo-URL que referencia datos almacenados en el navegador.
// Se usa comúnmente para mostrar imágenes, videos o permitir descargas.
const blobURL = URL.createObjectURL(blobTexto);
appendConsole2_2(`URL del Blob creada: ${blobURL}`);

// 4. Descargar el Blob
// Adjuntamos la funcionalidad al botón de descarga.
downloadBlobButton.onclick = () => {
    const a = document.createElement('a');
    a.href = blobURL;
    a.download = 'mi_blob_descargado.txt'; // Nombre del archivo al descargar
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // IMPORTANTE: Liberar la URL del objeto cuando ya no se necesita.
    // Esto es crucial para la gestión de memoria.
    URL.revokeObjectURL(blobURL);
    appendConsole2_3("Se ha intentado descargar el Blob. URL revocada.");
    output2_3.innerHTML = `
        <p>Se ha creado un <code>Blob</code> a partir de varios segmentos de texto y bytes.</p>
        <p>Tamaño del Blob: ${blobTexto.size} bytes. Tipo: ${blobTexto.type}</p>
        <p>Se ha generado una URL de objeto para el Blob.</p>
        <p>Haz click en el botón "Descargar Blob (texto)" para probar la descarga.</p>
        <p>Revisa la consola (F12) para ver la URL generada y el contenido del Blob leído.</p>
    `;
};


// Aprendizaje: Blob proporciona una forma poderosa de trabajar con datos binarios
// en el navegador. Es la base para APIs como File (que es un tipo especial de Blob),
// y permite operaciones como la creación de archivos descargables, la manipulación
// de imágenes o la preparación de datos para enviar a un servidor. Es fundamental
// revocar las ObjectURLs para evitar fugas de memoria.

output2_3.innerHTML = `
    <p>Se ha creado un <code>Blob</code> a partir de varios segmentos de texto y bytes.</p>
    <p>Tamaño del Blob: ${blobTexto.size} bytes. Tipo: ${blobTexto.type}</p>
    <p>Se ha generado una URL de objeto para el Blob.</p>
    <p>Haz click en el botón "Descargar Blob (texto)" para probar la descarga.</p>
    <p>Revisa la consola (F12) para ver la URL generada y el contenido del Blob leído.</p>
`;


// ==========================================================
// TEMA: 2.4 File y FileReader — 01/01/2024
// ==========================================================
// Este bloque se centra en la interfaz File, que es un tipo especial de Blob,
// y la API FileReader, que permite a las aplicaciones web leer asincrónicamente
// el contenido de los archivos (o Blobs) almacenados en el ordenador del usuario.
// Esto es esencial para cargar archivos locales (imágenes, documentos) en una
// aplicación web.

const output2_4 = document.getElementById('output-2-4');
const console2_4 = document.getElementById('console-2-4');
const fileInput = document.getElementById('fileInput');
let consoleLog2_4 = "";

function appendConsole2_4(message) {
    consoleLog2_4 += message + "\n";
    console2_4.textContent = consoleLog2_4;
    console.log(message);
}

appendConsole2_4("2.4 File y FileReader:");

// Manejador del evento 'change' del input de tipo 'file'
fileInput.addEventListener('change', (event) => {
    const files = event.target.files; // Accede a la lista de archivos seleccionados

    if (files.length === 0) {
        appendConsole2_4("Ningún archivo seleccionado.");
        output2_4.innerHTML = "<p>Ningún archivo seleccionado.</p>";
        return;
    }

    const file = files[0]; // Tomamos el primer archivo seleccionado
    appendConsole2_4(`\nArchivo seleccionado: ${file.name}`);
    appendConsole2_4(`Tipo de archivo (MIME): ${file.type}`);
    appendConsole2_4(`Tamaño del archivo: ${file.size} bytes`);
    appendConsole2_4(`Última modificación: ${new Date(file.lastModified).toLocaleDateString()}`);

    // File es un tipo de Blob, así que tiene propiedades como size y type.
    // Además, tiene name y lastModified.

    // Usando FileReader para leer el contenido del archivo
    const reader = new FileReader();

    // Evento que se dispara cuando la lectura del archivo ha terminado con éxito
    reader.onload = function(e) {
        const contenido = e.target.result; // El resultado de la lectura
        appendConsole2_4(`\nContenido del archivo (primeras 200 chars): \n"${contenido.substring(0, 200)}..."`);
        output2_4.innerHTML = `
            <p><strong>Nombre del archivo:</strong> ${file.name}</p>
            <p><strong>Tipo:</strong> ${file.type}</p>
            <p><strong>Tamaño:</strong> ${file.size} bytes</p>
            <p><strong>Contenido (extracto):</strong></p>
            <div style="background-color: #f0f8ff; border: 1px solid #cceeff; padding: 10px; max-height: 150px; overflow-y: auto;">
                ${contenido.substring(0, 500).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
                ${contenido.length > 500 ? '... (contenido truncado)' : ''}
            </div>
            <p>Revisa la consola (F12) para más detalles.</p>
        `;
    };

    // Evento que se dispara si ocurre un error durante la lectura
    reader.onerror = function() {
        appendConsole2_4(`Error al leer el archivo: ${reader.error.message}`);
        output2_4.innerHTML = `<p style="color: red;">Error al leer el archivo: ${reader.error.message}</p>`;
    };

    // Métodos para leer el archivo:
    // reader.readAsText(file, [encoding]): lee el contenido como texto.
    // reader.readAsDataURL(file): lee el contenido como una URL de datos (para imágenes).
    // reader.readAsArrayBuffer(file): lee el contenido como un ArrayBuffer.
    appendConsole2_4(`Iniciando lectura del archivo como texto...`);
    reader.readAsText(file, 'UTF-8'); // Especificamos UTF-8 para texto.
});

// Aprendizaje: File es una extensión de Blob que añade metadatos del sistema
// de archivos. FileReader es la API clave para interactuar con los archivos
// seleccionados por el usuario, permitiendo leer su contenido en diferentes
// formatos (texto, ArrayBuffer, Data URL) de forma asincrónica. Esto es vital
// para aplicaciones que necesitan procesar archivos locales (editores de texto,
// visores de imágenes, etc.).

output2_4.innerHTML = `
    <p>Haz click en "Selecciona un archivo" y elige un archivo de texto (ej. un .txt o este mismo main.js)
       para ver cómo <code>File</code> y <code>FileReader</code> funcionan.</p>
    <p>La información y el contenido (parcial) del archivo se mostrarán aquí y en la consola.</p>
`;