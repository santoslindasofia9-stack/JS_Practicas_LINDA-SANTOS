// TEMA: 4.1 Propiedades y Métodos de Formularios — 20/07/2024
// Este bloque demuestra cómo acceder a un formulario y sus elementos usando propiedades y métodos del DOM.
document.addEventListener('DOMContentLoaded', () => { // Asegura que el DOM esté completamente cargado
    console.log('// --- INICIO TEMA 4.1 ---');

    const miFormulario = document.getElementById('miFormulario');
    const resultado4_1 = document.getElementById('resultado4-1');

    if (miFormulario) {
        // Aprendizaje 1: Acceder al formulario por su ID
        console.log('Formulario por ID:', miFormulario);

        // Aprendizaje 2: Acceder a los elementos del formulario a través de la propiedad 'elements'
        // 'elements' es una colección de todos los controles de formulario dentro del <form>.
        console.log('Elementos del formulario (miFormulario.elements):', miFormulario.elements);

        // Aprendizaje 3: Acceder a un elemento por su 'name' directamente como propiedad del formulario
        // Esto es una forma conveniente de acceder a los inputs si tienen un atributo 'name'.
        const nombreInput = miFormulario.elements.nombreUsuario; // Acceso por name desde elements
        const emailInput = miFormulario.emailUsuario;             // Acceso directo como propiedad del form (si name coincide)

        console.log('Input de Nombre (por elements.name):', nombreInput);
        console.log('Valor del Input de Nombre:', nombreInput.value);
        console.log('Input de Email (por form.name):', emailInput);
        console.log('Valor del Input de Email:', emailInput.value);

        // Aprendizaje 4: Modificar propiedades de elementos del formulario
        emailInput.value = 'nuevo.email@example.com';
        console.log('Nuevo valor del Email:', emailInput.value);

        // Ejemplo de propiedades útiles del formulario
        console.log('Nombre del formulario (name):', miFormulario.name); // Si tuviera un atributo name
        console.log('Método del formulario (method):', miFormulario.method);
        console.log('Acción del formulario (action):', miFormulario.action);

        miFormulario.addEventListener('submit', (event) => {
            event.preventDefault(); // Evita que el formulario se envíe realmente
            console.log('Formulario 4.1 enviado (prevented).');
            console.log('Valor actual del nombre:', miFormulario.nombreUsuario.value);
            console.log('Valor actual del email:', miFormulario.emailUsuario.value);
            resultado4_1.innerHTML = `<p>Formulario 4.1 procesado. Nombre: <strong>${miFormulario.nombreUsuario.value}</strong>, Email: <strong>${miFormulario.emailUsuario.value}</strong></p>`;
            console.log('// --- FIN TEMA 4.1 ---');
        });
    } else {
        console.error('No se encontró el formulario con ID "miFormulario".');
    }
});


// TEMA: 4.2 Enfocado: enfoque/desenfoque — 20/07/2024
// Este bloque demuestra cómo usar los eventos 'focus' y 'blur' en campos de entrada.
document.addEventListener('DOMContentLoaded', () => {
    console.log('// --- INICIO TEMA 4.2 ---');

    const inputFocus1 = document.getElementById('inputFocus1');
    const inputFocus2 = document.getElementById('inputFocus2');
    const resultado4_2 = document.getElementById('resultado4-2');

    let logFocusBlur = (message) => {
        const p = document.createElement('p');
        p.textContent = message;
        resultado4_2.appendChild(p);
        resultado4_2.scrollTop = resultado4_2.scrollHeight; // Scroll automático
        console.log(message);
    };

    if (inputFocus1 && inputFocus2) {
        // Aprendizaje 1: El evento 'focus' se dispara cuando un elemento recibe el foco.
        inputFocus1.addEventListener('focus', () => {
            logFocusBlur('Campo 1: ¡Foco!');
            inputFocus1.style.backgroundColor = '#fff3e0'; // Resaltar al enfocar
        });

        // Aprendizaje 2: El evento 'blur' se dispara cuando un elemento pierde el foco.
        inputFocus1.addEventListener('blur', () => {
            logFocusBlur('Campo 1: Desenfoque.');
            inputFocus1.style.backgroundColor = 'white'; // Quitar resaltado al desenfocar
        });

        inputFocus2.addEventListener('focus', () => {
            logFocusBlur('Campo 2: ¡Foco!');
            inputFocus2.style.backgroundColor = '#fff3e0';
        });

        inputFocus2.addEventListener('blur', () => {
            logFocusBlur('Campo 2: Desenfoque.');
            inputFocus2.style.backgroundColor = 'white';
            console.log('// --- FIN TEMA 4.2 ---');
        });

        // Aprendizaje 3 (Opcional): El método .focus() puede establecer el foco programáticamente.
        // Descomenta la siguiente línea para que el campo 1 tenga foco al cargar la página
        // inputFocus1.focus();

        // Aprendizaje 4 (Opcional): El método .blur() puede quitar el foco programáticamente.
        // Puedes probarlo en la consola del navegador: document.getElementById('inputFocus1').blur();
    } else {
        console.error('No se encontraron los inputs para el tema 4.2.');
    }
});


// TEMA: 4.3 Eventos: change, input, cut, copy, paste — 20/07/2024
// Este bloque explora varios eventos de interacción con campos de texto.
document.addEventListener('DOMContentLoaded', () => {
    console.log('// --- INICIO TEMA 4.3 ---');

    const areaTextoChange = document.getElementById('areaTextoChange');
    const inputInput = document.getElementById('inputInput');
    const inputCopyPaste = document.getElementById('inputCopyPaste');
    const resultado4_3 = document.getElementById('resultado4-3');

    let logEvent = (elementId, eventType, value = '') => {
        const p = document.createElement('p');
        p.textContent = `[${elementId}] Evento '${eventType}' - Valor: "${value}"`;
        resultado4_3.appendChild(p);
        resultado4_3.scrollTop = resultado4_3.scrollHeight;
        console.log(`[${elementId}] Evento '${eventType}' - Valor: "${value}"`);
    };

    if (areaTextoChange && inputInput && inputCopyPaste) {
        // Aprendizaje 1: Evento 'change'
        // Se dispara cuando el valor de un elemento cambia Y el elemento pierde el foco (blur).
        // Útil para validaciones finales o cuando no se necesita feedback instantáneo.
        areaTextoChange.addEventListener('change', (event) => {
            logEvent('areaTextoChange', 'change', event.target.value);
        });

        // Aprendizaje 2: Evento 'input'
        // Se dispara inmediatamente cuando el valor de un elemento cambia (al escribir cada carácter, pegar, etc.).
        // Útil para feedback instantáneo, búsquedas en tiempo real, contadores de caracteres.
        inputInput.addEventListener('input', (event) => {
            logEvent('inputInput', 'input', event.target.value);
        });

        // Aprendizaje 3: Evento 'cut'
        // Se dispara cuando el usuario corta contenido de un elemento.
        inputCopyPaste.addEventListener('cut', (event) => {
            logEvent('inputCopyPaste', 'cut', `Texto cortado (posiblemente): ${window.getSelection().toString()}`);
            // Nota: event.clipboardData puede no estar disponible o ser modificable directamente en 'cut'.
        });

        // Aprendizaje 4: Evento 'copy'
        // Se dispara cuando el usuario copia contenido de un elemento.
        inputCopyPaste.addEventListener('copy', (event) => {
            logEvent('inputCopyPaste', 'copy', `Texto copiado: ${window.getSelection().toString()}`);
            // Puedes modificar el contenido copiado: event.clipboardData.setData('text/plain', 'Mi texto personalizado');
            // event.preventDefault(); // Para evitar la copia por defecto y usar el nuestro.
        });

        // Aprendizaje 5: Evento 'paste'
        // Se dispara cuando el usuario pega contenido en un elemento.
        inputCopyPaste.addEventListener('paste', (event) => {
            const pastedText = event.clipboardData.getData('text');
            logEvent('inputCopyPaste', 'paste', `Texto pegado: ${pastedText}`);
            // Puedes limpiar o modificar el texto pegado antes de que se inserte.
            // event.preventDefault(); // Para evitar el pegado por defecto y manejarlo manualmente.
            // event.target.value = event.target.value + pastedText.toUpperCase(); // Pegar en mayúsculas
        });
    } else {
        console.error('No se encontraron todos los elementos para el tema 4.3.');
    }
    console.log('// --- FIN TEMA 4.3 ---');
});


// TEMA: 4.4 Formularios: evento y método submit — 20/07/2024
// Este bloque muestra cómo manejar el envío de formularios.
document.addEventListener('DOMContentLoaded', () => {
    console.log('// --- INICIO TEMA 4.4 ---');

    const formSubmit = document.getElementById('formSubmit');
    const btnSubmitJS = document.getElementById('btnSubmitJS');
    const resultado4_4 = document.getElementById('resultado4-4');

    if (formSubmit && btnSubmitJS) {
        // Aprendizaje 1: Manejar el evento 'submit'
        // Este evento se dispara cuando el formulario se envía, ya sea por un <input type="submit">
        // o por el método form.submit(). Es el punto ideal para validación y procesamiento antes del envío real.
        formSubmit.addEventListener('submit', (event) => {
            // event.preventDefault() es crucial para detener el comportamiento predeterminado del navegador
            // (que es recargar la página y enviar los datos).
            event.preventDefault();
            console.log('Evento submit detectado.');
            const valorCampo = document.getElementById('campoSubmit').value;
            resultado4_4.innerHTML = `<p><strong>Evento 'submit' manejado:</strong> El formulario intentó enviarse.</p>
                                     <p>Dato recolectado: <strong>${valorCampo}</strong></p>
                                     <p>El envío por defecto fue prevenido (<code>event.preventDefault()</code>).</p>`;
            console.log(`Dato del formulario: ${valorCampo}`);
            console.log('// Aquí podrías enviar los datos con Fetch/AJAX en lugar de la recarga de la página.');
        });

        // Aprendizaje 2: El método form.submit()
        // Este método envía el formulario programáticamente, simulando un clic en el botón de submit.
        // ¡Importante! form.submit() NO dispara el evento 'submit'. Si necesitas que el evento se dispare
        // para ejecutar validaciones, usa el método .click() en el botón de submit si existe, o refactoriza.
        // Si quieres que form.submit() disparé el evento 'submit' tendrías que simularlo manualmente o
        // llamar a la lógica de validación directamente. Para este ejemplo, lo manejaremos así:
        btnSubmitJS.addEventListener('click', () => {
            console.log('Botón "Enviar con JS" clicado. Llamando a formSubmit.submit().');
            // Nota: form.submit() no dispara el evento 'submit'. Si lo necesitamos, debemos llamarlo explícitamente o
            // refactorizar la lógica de envío. Para este ejercicio, simplemente simularemos el envío.
            resultado4_4.innerHTML = `<p><strong>Método <code>form.submit()</code> llamado:</strong></p>
                                     <p>¡Atención! <code>form.submit()</code> NO dispara el evento 'submit'.</p>
                                     <p>Si este botón realizara un envío real (sin <code>preventDefault</code>), la página se recargaría.</p>`;
            // Si quisieras que el evento submit se disparara para hacer validaciones etc., deberías llamar
            // a la función que maneja el submit directamente, o usar el .click() en un botón de submit oculto.
            // Para fines demostrativos, aquí el `formSubmit.submit()` sí recargaría la página si no hubiera un `event.preventDefault()`
            // en el evento `submit`.
            // Para ver el efecto de form.submit() sin el preventDefault, puedes comentarlo en el listener de submit.
            // Pero para el propósito de este ejercicio, dejaremos el preventDefault activo en el listener.
            
            // Para ilustrar el efecto de enviar sin preventDefault,
            // si el listener de submit no tuviera event.preventDefault(), la siguiente línea
            // causaría una recarga de la página.
            // formSubmit.submit(); 
            console.log('// --- FIN TEMA 4.4 ---');
        });

    } else {
        console.error('No se encontraron el formulario o el botón para el tema 4.4.');
    }
});