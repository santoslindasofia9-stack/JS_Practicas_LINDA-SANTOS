// ==========================================================
// TEMA: 2.1 Introducción a los eventos en el navegador - 20/05/2024
// Este bloque introduce el concepto de eventos en el navegador.
// Se muestra un ejemplo básico de cómo añadir un "escuchador de eventos" (event listener)
// a un botón para que reaccione a un clic.
// Aprendimos:
// - Los eventos son acciones o sucesos que ocurren en el navegador.
// - `addEventListener()` es la forma estándar de registrar funciones para que se ejecuten cuando ocurre un evento.
// - El primer argumento es el tipo de evento (ej. 'click'), el segundo es la función a ejecutar.
// ==========================================================
document.addEventListener('DOMContentLoaded', () => { // Asegura que el DOM esté completamente cargado antes de ejecutar el script

    const btnSaludar = document.getElementById('btnSaludar');
    const resultado2_1 = document.getElementById('resultado2-1');

    // Función que se ejecutará cuando el botón sea clickeado
    function handleClick() {
        resultado2_1.textContent = '¡Hola! Has hecho clic en el botón. Evento capturado.';
        btnSaludar.style.backgroundColor = '#880e4f'; // Cambiar color del botón
    }

    // Añadir el escuchador de eventos 'click' al botón
    btnSaludar.addEventListener('click', handleClick);

    // Opcional: Mostrar en consola que el script se ha cargado para este tema
    console.log('2.1: Escuchador de eventos para el botón de saludo inicializado.');


    // ==========================================================
    // TEMA: 2.2 Propagación y captura de eventos - 20/05/2024
    // Este bloque explora cómo los eventos se propagan a través del árbol DOM.
    // Se demuestra tanto la fase de captura (cuando el evento viaja del ancestro al objetivo)
    // como la fase de burbujeo (cuando el evento viaja del objetivo al ancestro).
    // Aprendimos:
    // - Fase de Captura: El evento desciende desde el elemento raíz hasta el elemento objetivo.
    // - Fase de Burbujeo: El evento asciende desde el elemento objetivo hasta el elemento raíz.
    // - `addEventListener(evento, funcion, useCapture)`: El tercer argumento `useCapture` (booleano)
    //   determina si el escuchador se activa en la fase de captura (true) o burbujeo (false, por defecto).
    // ==========================================================
    const divAbuelo = document.getElementById('divAbuelo');
    const divPadre = document.getElementById('divPadre');
    const btnHijo = document.getElementById('btnHijo');
    const eventLog2_2 = document.getElementById('eventLog2-2');

    function logEvent(elementName, phase) {
        const logEntry = document.createElement('div');
        logEntry.textContent = `Evento '${elementName}' en fase de ${phase}.`;
        eventLog2_2.prepend(logEntry); // Añadir al principio para ver el orden
        console.log(`2.2: Evento '${elementName}' en fase de ${phase}.`);
    }

    // Escuchadores para la fase de CAPTURA (tercer argumento: true)
    divAbuelo.addEventListener('click', () => logEvent('Abuelo', 'captura'), true);
    divPadre.addEventListener('click', () => logEvent('Padre', 'captura'), true);
    btnHijo.addEventListener('click', () => logEvent('Hijo', 'captura'), true);

    // Escuchadores para la fase de BURBUJEO (tercer argumento: false o omitido)
    divAbuelo.addEventListener('click', () => logEvent('Abuelo', 'burbujeo'), false);
    divPadre.addEventListener('click', () => logEvent('Padre', 'burbujeo'), false);
    btnHijo.addEventListener('click', () => logEvent('Hijo', 'burbujeo'), false);

    console.log('2.2: Escuchadores de eventos para propagación inicializados (captura y burbujeo).');


    // ==========================================================
    // TEMA: 2.3 Delegación de eventos - 20/05/2024
    // Este bloque ilustra la técnica de delegación de eventos.
    // En lugar de añadir un escuchador a cada elemento individual en una lista (por ejemplo),
    // se añade un único escuchador al contenedor padre. Cuando un evento burbujea desde un hijo,
    // el padre puede detectarlo y determinar qué hijo lo originó usando `event.target`.
    // Aprendimos:
    // - Reduce el número de escuchadores, mejorando el rendimiento y el uso de memoria.
    // - Útil para listas dinámicas (elementos añadidos/eliminados después de la carga inicial del DOM).
    // - `event.target` nos da el elemento exacto donde ocurrió el evento.
    // - `event.currentTarget` nos da el elemento al que se adjuntó el escuchador.
    // ==========================================================
    const listaDelegacion = document.getElementById('listaDelegacion');
    const resultado2_3 = document.getElementById('resultado2-3');

    listaDelegacion.addEventListener('click', (event) => {
        // Verificar si el clic fue en un elemento <li>
        if (event.target.tagName === 'LI') {
            const itemText = event.target.textContent;
            const itemData = event.target.dataset.item; // Acceder a data-item
            resultado2_3.textContent = `Has clickeado en: "${itemText}" (data-item: ${itemData}).`;
            console.log(`2.3: Elemento clickeado mediante delegación: ${itemText}`);
            // Opcional: cambiar estilo del elemento clickeado
            event.target.style.backgroundColor = '#e0f7fa';
            setTimeout(() => {
                event.target.style.backgroundColor = ''; // Volver al color original
            }, 500);
        }
    });

    console.log('2.3: Escuchador de eventos para delegación de lista inicializado.');


    // ==========================================================
    // TEMA: 2.4 Acciones predeterminadas del navegador - 20/05/2024
    // Este bloque explica cómo prevenir las acciones por defecto que el navegador
    // realiza cuando ocurren ciertos eventos (ej. enviar un formulario, navegar a un enlace).
    // Aprendimos:
    // - `event.preventDefault()`: Es el método clave para detener la acción predeterminada.
    // - Es útil para validación de formularios (evitar envío si hay errores) o para crear
    //   comportamientos personalizados para elementos como enlaces.
    // ==========================================================
    const myForm = document.getElementById('myForm');
    const nombreInput = document.getElementById('nombre');
    const formMessage = document.getElementById('formMessage');

    myForm.addEventListener('submit', (event) => {
        // Prevenir el envío por defecto del formulario
        event.preventDefault();

        if (nombreInput.value.trim() === '') {
            formMessage.textContent = 'Por favor, ingresa tu nombre antes de enviar.';
            console.warn('2.4: Intento de envío de formulario sin nombre.');
        } else {
            formMessage.textContent = `Formulario enviado (simulado) con nombre: ${nombreInput.value}.`;
            formMessage.style.color = 'green';
            console.log(`2.4: Formulario simulado enviado con nombre: ${nombreInput.value}.`);
            // Aquí normalmente harías una petición AJAX o alguna otra lógica
        }
    });

    const enlaceBloqueado = document.getElementById('enlaceBloqueado');
    const resultado2_4_enlace = document.getElementById('resultado2-4-enlace');

    enlaceBloqueado.addEventListener('click', (event) => {
        // Prevenir la acción predeterminada de navegar a la URL del enlace
        event.preventDefault();
        resultado2_4_enlace.textContent = '¡La navegación del enlace ha sido bloqueada!';
        console.log('2.4: Navegación del enlace bloqueada con preventDefault().');
    });

    console.log('2.4: Escuchadores para acciones predeterminadas inicializados.');


    // ==========================================================
    // TEMA: 2.5 Envío de eventos personalizados - 20/05/2024
    // Este bloque demuestra cómo crear y disparar nuestros propios eventos personalizados.
    // Esto es útil para comunicar entre diferentes partes de tu aplicación JavaScript
    // sin tener que acoplar directamente funciones.
    // Aprendimos:
    // - `CustomEvent`: Constructor para crear un nuevo evento personalizado.
    // - `detail`: Propiedad de `CustomEvent` para pasar datos personalizados junto con el evento.
    // - `dispatchEvent()`: Método para disparar un evento en un elemento específico.
    // - Los eventos personalizados deben tener escuchadores como los eventos nativos.
    // ==========================================================
    const btnCustomEvent = document.getElementById('btnCustomEvent');
    const resultado2_5 = document.getElementById('resultado2-5');

    // 1. Definir el nombre de nuestro evento personalizado
    const MY_CUSTOM_EVENT_NAME = 'colorChangeRequested';

    // 2. Añadir un escuchador para nuestro evento personalizado en el párrafo
    resultado2_5.addEventListener(MY_CUSTOM_EVENT_NAME, (event) => {
        const newColor = event.detail.color; // Acceder a los datos pasados en el evento
        const message = event.detail.message;

        resultado2_5.style.backgroundColor = newColor;
        resultado2_5.textContent = `¡Evento personalizado recibido! ${message} Nuevo color: ${newColor}.`;
        console.log(`2.5: Evento personalizado '${MY_CUSTOM_EVENT_NAME}' recibido. Datos:`, event.detail);
    });

    // 3. Cuando se hace clic en el botón, disparamos el evento personalizado
    btnCustomEvent.addEventListener('click', () => {
        // Crear una instancia de CustomEvent
        const customEvent = new CustomEvent(MY_CUSTOM_EVENT_NAME, {
            detail: {
                color: '#ffc1e3', // Un rosa más claro
                message: 'El botón disparó el cambio.'
            },
            bubbles: true, // Permitir que el evento burbujee (opcional, pero buena práctica si otros elementos podrían escucharlo)
            cancelable: true // Permitir que el evento sea cancelado (opcional)
        });

        // Disparar el evento en el elemento `resultado2_5`
        resultado2_5.dispatchEvent(customEvent);
        console.log(`2.5: Evento personalizado '${MY_CUSTOM_EVENT_NAME}' disparado.`);
    });

    console.log('2.5: Escuchadores para eventos personalizados inicializados.');

}); // Fin de DOMContentLoaded