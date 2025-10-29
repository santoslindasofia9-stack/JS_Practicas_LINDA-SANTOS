// TEMA: Marcos y Ventanas - Sección General
// Esta es la sección introductoria que abarca los temas relacionados con la interacción
// y manejo de ventanas del navegador, incluyendo ventanas emergentes, comunicación
// entre ellas y aspectos de seguridad como el clickjacking.

// ------------------------------------------------------------------------------
// 6.1.1 Ventanas emergentes y métodos de ventana — 20/11/2023
// Este bloque de código demuestra cómo abrir nuevas ventanas (o pestañas)
// utilizando el método window.open() de JavaScript. También muestra cómo
// almacenar la referencia a la nueva ventana para poder interactuar con ella
// posteriormente (por ejemplo, para cerrarla o enviarle mensajes).
// Aprendí que window.open() es un método poderoso pero que debe usarse con
// precaución debido a los bloqueadores de pop-ups y la experiencia del usuario.
// También se puede controlar el tamaño, la posición y las características de la nueva ventana.
// ------------------------------------------------------------------------------
let newWindow = null; // Variable para almacenar la referencia a la nueva ventana

document.getElementById('openNewWindowBtn').addEventListener('click', () => {
    // Abrimos una nueva ventana/pestaña.
    // El primer argumento es la URL, el segundo el nombre (target), el tercero son las opciones.
    newWindow = window.open('about:blank', '_blank', 'width=400,height=300,left=200,top=200');

    if (newWindow) {
        // Si la ventana se abrió correctamente (no fue bloqueada por el navegador)
        const outputDiv = document.getElementById('windowOpenOutput');
        outputDiv.innerHTML = `Ventana abierta con éxito. Nombre: <code>${newWindow.name}</code>. <br>
                                 Puedes ver una referencia a la ventana en la consola: <code>newWindow</code>. <br>
                                 Contenido inicial de la nueva ventana: <br>
                                 <pre><code>${newWindow.document.body.innerHTML}</code></pre>`;

        // Modificamos el contenido de la nueva ventana para que sea visible
        newWindow.document.write(`
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <title>Ventana Hija</title>
                <style>
                    body { font-family: Arial, sans-serif; background-color: #f0f8ff; padding: 20px; text-align: center; }
                    h2 { color: #4682b4; }
                    button { background-color: #4682b4; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; }
                </style>
            </head>
            <body>
                <h2>Soy una Ventana Hija</h2>
                <p>Esta ventana fue abierta por la ventana principal.</p>
                <p id="messageFromParent">Esperando mensaje...</p>
                <button id="sendMessageToParentBtn">Enviar Mensaje al Padre</button>
                <script>
                    document.getElementById('sendMessageToParentBtn').addEventListener('click', () => {
                        window.opener.postMessage('¡Hola desde la ventana hija!', window.location.origin);
                    });
                    window.addEventListener('message', (event) => {
                        if (event.origin !== window.location.origin) return; // Asegurar que el origen sea el mismo
                        document.getElementById('messageFromParent').textContent = 'Mensaje del padre: ' + event.data;
                    });
                </script>
            </body>
            </html>
        `);
        newWindow.document.close(); // Importante cerrar el documento después de escribir
        console.log('Referencia a la nueva ventana:', newWindow);

    } else {
        // Si el navegador bloqueó la ventana emergente
        document.getElementById('windowOpenOutput').textContent = '¡La ventana emergente fue bloqueada por el navegador!';
        console.warn('La ventana emergente fue bloqueada. Asegúrate de permitir pop-ups para este sitio.');
    }
});

document.getElementById('closeOpenedWindowBtn').addEventListener('click', () => {
    if (newWindow && !newWindow.closed) {
        newWindow.close(); // Cerramos la ventana si está abierta
        document.getElementById('windowOpenOutput').textContent = 'Ventana abierta cerrada.';
        document.getElementById('windowMessageOutput').textContent = '';
        document.getElementById('receivedMessagesOutput').textContent = 'Esperando mensajes...';
        console.log('Ventana cerrada.');
    } else {
        document.getElementById('windowOpenOutput').textContent = 'No hay ventana abierta para cerrar.';
        console.warn('No hay ventana para cerrar o ya está cerrada.');
    }
});


// ------------------------------------------------------------------------------
// 6.2 Comunicación entre ventanas — 20/11/2023
// Este bloque de código explica cómo dos ventanas del navegador (por ejemplo,
// una ventana principal y una ventana emergente abierta por ella) pueden
// comunicarse entre sí. El método principal es postMessage(), que permite
// enviar mensajes de forma segura entre diferentes orígenes (si se especifica
// el origen de destino).
// Aprendí la importancia de verificar event.origin al recibir mensajes para
// evitar vulnerabilidades de seguridad y cómo window.opener permite a la
// ventana hija referenciar a su padre.
// ------------------------------------------------------------------------------

// Listener para recibir mensajes de la ventana hija
window.addEventListener('message', (event) => {
    // Es crucial verificar el origen del mensaje para evitar ataques de seguridad
    // Aquí, asumimos que el origen de la ventana hija es el mismo que el de la principal
    if (event.origin !== window.location.origin) {
        console.warn('Mensaje recibido de un origen diferente:', event.origin);
        return; // Ignoramos mensajes de orígenes no esperados
    }

    const receivedMessagesDiv = document.getElementById('receivedMessagesOutput');
    receivedMessagesDiv.innerHTML += `<div>Recibido: <em>${event.data}</em> (de origen: <code>${event.origin}</code>)</div>`;
    console.log('Mensaje recibido de la ventana hija:', event.data);
});

document.getElementById('sendMessageToNewWindowBtn').addEventListener('click', () => {
    if (newWindow && !newWindow.closed) {
        // Enviamos un mensaje a la ventana 'newWindow'.
        // El segundo argumento es el 'targetOrigin'. '*' significa cualquier origen,
        // pero es más seguro especificar el origen exacto de la ventana de destino
        // si se conoce, o el mismo origen si es una ventana hija nuestra.
        newWindow.postMessage('¡Hola desde la ventana principal!', window.location.origin);
        document.getElementById('windowMessageOutput').textContent = 'Mensaje enviado a la ventana hija.';
        console.log('Mensaje "¡Hola desde la ventana principal!" enviado a la ventana hija.');
    } else {
        document.getElementById('windowMessageOutput').textContent = 'No hay ventana abierta para enviar mensaje.';
        console.warn('No se puede enviar mensaje: la ventana hija no está abierta o ya está cerrada.');
    }
});

// ------------------------------------------------------------------------------
// 6.3 El ataque de secuestro de clics (Clickjacking) — 20/11/2023
// Esta sección aborda la vulnerabilidad de seguridad conocida como Clickjacking.
// El Clickjacking ocurre cuando un atacante superpone una interfaz de usuario
// transparente o engañosa sobre una interfaz de usuario legítima de otra aplicación,
// engañando al usuario para que haga clic en algo que no pretendía.
// Aprendí que la prevención se basa principalmente en dos técnicas:
// 1. Encabezados HTTP "X-Frame-Options": Este encabezado le dice al navegador
//    si se le permite a la página ser renderizada dentro de un <frame>, <iframe>,
//    <embed> u <object>. Sus valores pueden ser DENY (nunca), SAMEORIGIN (solo
//    si es del mismo origen) o ALLOW-FROM (origen específico).
// 2. Frame-busting / Frame-breaking scripts: Scripts en JavaScript que detectan
//    si la página está dentro de un frame y, si es así, intenta romperlo (redirigir
//    la página superior a sí misma). Sin embargo, son menos efectivos hoy día.
// Es crucial para la seguridad web entender cómo funcionan y cómo protegerse.
// ------------------------------------------------------------------------------

document.getElementById('simulateClickjackingBtn').addEventListener('click', () => {
    const consoleOutputDiv = document.getElementById('clickjackingConsoleOutput');
    consoleOutputDiv.innerHTML = `
        <p style="color: #0f0;">Simulando explicación de Clickjacking...</p>
        <p>Abre la consola (F12) para ver los detalles.</p>
    `;

    console.groupCollapsed('%c6.1.3 El ataque de secuestro de clics (Clickjacking)', 'color: red; font-weight: bold;');
    console.warn('¡ADVERTENCIA! Esta es una explicación teórica y simulada. NO intentes esto en sitios reales sin permiso explícito.');
    console.log('El Clickjacking es un ataque donde un atacante superpone una capa transparente (un iframe oculto) sobre una página web legítima.');
    console.log('El usuario cree que está haciendo clic en la página visible, pero en realidad está haciendo clic en el iframe oculto.');
    console.log('Por ejemplo, un botón "Comprar ahora" falso podría estar sobre un botón "Confirmar compra" de un sitio bancario.');
    console.log('\n--- ¿Cómo funciona? ---');
    console.log('1. El atacante crea una página web maliciosa.');
    console.log('2. Dentro de esta página, incrusta un iframe con la página legítima (por ejemplo, un banco o red social).');
    console.log('3. El iframe se hace transparente (opacity: 0) y se posiciona exactamente sobre un elemento interactivo (un botón) de la página legítima.');
    console.log('4. El usuario, al intentar interactuar con el diseño engañoso de la página del atacante, hace clic en el iframe oculto.');
    console.log('5. Esto ejecuta una acción en el sitio legítimo (como una transferencia de dinero o un "me gusta") sin el conocimiento del usuario.');

    console.log('\n--- Prevención (medidas de defensa) ---');
    console.log('1. %cX-Frame-Options HTTP Header:', 'font-weight: bold;');
    console.log('   El servidor web puede enviar este encabezado para indicar si el navegador puede o no renderizar una página en un <frame> o <iframe>.');
    console.log('   - %cDENY:%c La página no puede ser mostrada en un frame, incluso si es del mismo origen.', 'color: orange;', 'color: unset;');
    console.log('   - %cSAMEORIGIN:%c La página solo puede ser mostrada en un frame si el frame está en el mismo origen que la página.', 'color: orange;', 'color: unset;');
    console.log('   - %cALLOW-FROM uri:%c Permite incrustar la página solo desde el URI especificado (obsoleto y con problemas de compatibilidad).', 'color: orange;', 'color: unset;');
    console.log('   Ejemplo de encabezado en el servidor: `X-Frame-Options: DENY`');
    console.log('   El equivalente moderno y más flexible es la Directiva `frame-ancestors` en Content Security Policy (CSP).');

    console.log('\n2. %cFrame-busting / Frame-breaking scripts (JavaScript):', 'font-weight: bold;');
    console.log('   Un script en la página que verifica si está siendo cargada dentro de un frame. Si lo detecta, intenta "romper" el frame.');
    console.log('   Ejemplo de código (aunque no siempre efectivo contra técnicas modernas de evasión):');
    console.log('   `if (window.self !== window.top) { window.top.location = window.self.location; }`');
    console.log('   Este script intenta que la ventana principal (top) cargue la URL de la ventana actual (self).');
    console.log('   Sin embargo, los navegadores han implementado protecciones que limitan la efectividad de estos scripts para evitar que un sitio legítimo rompa accidentalmente frames de otros sitios.');

    console.log('\n--- Ejercicio de Simulación (Conceptual) ---');
    console.log('Imagina que la página principal (esta) es el sitio malicioso del atacante.');
    console.log('Y la "Ventana Hija" que abrimos anteriormente es el sitio web legítimo (por ejemplo, un botón de "enviar dinero").');
    console.log('Si pudiéramos hacer que la Ventana Hija fuera invisible y la superpusiéramos sobre un botón falso en esta página,');
    console.log('el clic del usuario en el botón falso se registraría en la Ventana Hija.');
    console.warn('¡Afortunadamente, los navegadores y los sitios web modernos implementan medidas de seguridad como X-Frame-Options o CSP que dificultan estos ataques!');
    console.groupEnd();
});