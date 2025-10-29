// main.js - Prácticas de Eventos en la UI
// Fecha: 2023-10-27 (ejemplo, ajusta a tu fecha)

/**
 * 3.1 Eventos del Mouse
 * Este bloque demuestra el uso de eventos básicos del mouse como 'click', 'mousedown', 'mouseup',
 * 'mousemove' y 'contextmenu'. Se añaden escuchadores de eventos a un área específica
 * en el HTML y se muestra la información del evento en un cuadro de resultados.
 *
 * Aprendizaje: Comprender cómo capturar interacciones básicas del usuario con el mouse,
 * diferenciar entre los tipos de eventos y acceder a las propiedades del objeto Event.
 */
// TEMA: 3.1 Eventos del Mouse
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const mouseEventArea = document.getElementById('mouseEventArea');
    const mouseEventResult = document.getElementById('mouseEventResult');
    let clickCount = 0;
    let mouseDownCount = 0;
    let mouseUpCount = 0;
    let mouseMoveCount = 0;

    // Evento 'click': Se dispara cuando se presiona y suelta un botón del mouse sobre un elemento.
    mouseEventArea.addEventListener('click', (event) => {
        clickCount++;
        mouseEventResult.innerHTML += `<p>Click #${clickCount} en coordenadas: (${event.clientX}, ${event.clientY})</p>`;
        console.log('Click event:', event);
    });

    // Evento 'mousedown': Se dispara cuando se presiona un botón del mouse sobre un elemento.
    mouseEventArea.addEventListener('mousedown', () => {
        mouseDownCount++;
        mouseEventResult.innerHTML += `<p style="color: blue;">Mouse DOWN #${mouseDownCount}</p>`;
    });

    // Evento 'mouseup': Se dispara cuando se suelta un botón del mouse sobre un elemento.
    mouseEventArea.addEventListener('mouseup', () => {
        mouseUpCount++;
        mouseEventResult.innerHTML += `<p style="color: green;">Mouse UP #${mouseUpCount}</p>`;
    });

    // Evento 'mousemove': Se dispara cuando el puntero del mouse se mueve sobre un elemento.
    mouseEventArea.addEventListener('mousemove', (event) => {
        mouseMoveCount++;
        mouseEventResult.innerHTML = `<p>Mouse MOVE #${mouseMoveCount} en: (${event.clientX}, ${event.clientY})</p>`;
    });

    // Evento 'contextmenu': Se dispara cuando el usuario intenta abrir el menú contextual
    // (normalmente con el clic derecho del mouse). Prevenimos el comportamiento por defecto.
    mouseEventArea.addEventListener('contextmenu', (event) => {
        event.preventDefault(); // Evita que aparezca el menú contextual del navegador
        mouseEventResult.innerHTML += `<p style="color: red;">¡Menú contextual (clic derecho) bloqueado!</p>`;
        console.log('Context menu event:', event);
    });

    mouseEventResult.innerHTML = "<p><em>Haz clic o mueve el mouse sobre el cuadro.</em></p>";
});


/**
 * 3.2 Moviendo el mouse: mouseover/out, mouseenter/leave
 * Este bloque explica la diferencia entre los pares de eventos 'mouseover'/'mouseout' y
 * 'mouseenter'/'mouseleave'. Los primeros se disparan también cuando el puntero entra/sale
 * de los elementos hijos, mientras que los segundos solo se disparan en el elemento al que
 * están asignados, sin considerar los hijos.
 *
 * Aprendizaje: Entender la burbuja de eventos y la delegación, así como la utilidad de
 * cada par de eventos dependiendo de la necesidad de interacción con elementos anidados.
 */
// TEMA: 3.2 Moviendo el mouse: mouseover/out, mouseenter/leave
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const hoverAreaOverOut = document.getElementById('hoverAreaOverOut');
    const hoverAreaEnterLeave = document.getElementById('hoverAreaEnterLeave');
    const hoverEventResult = document.getElementById('hoverEventResult');

    // mouseover/mouseout: Se disparan cuando el puntero entra/sale del elemento O CUALQUIERA DE SUS HIJOS.
    hoverAreaOverOut.addEventListener('mouseover', (event) => {
        // event.target es el elemento donde ocurrió el evento (puede ser el padre o un hijo)
        // event.currentTarget es el elemento al que se le asignó el listener (siempre hoverAreaOverOut)
        hoverEventResult.innerHTML = `<p style="color: darkmagenta;">[mouseover] Entró en: ${event.target.nodeName} (${event.target.textContent.trim().split('\n')[0]})</p>`;
    });
    hoverAreaOverOut.addEventListener('mouseout', (event) => {
        hoverEventResult.innerHTML = `<p style="color: darkmagenta;">[mouseout] Salió de: ${event.target.nodeName} (${event.target.textContent.trim().split('\n')[0]})</p>`;
    });

    // mouseenter/mouseleave: Se disparan solo cuando el puntero entra/sale del elemento al que
    // se le asignó el listener, IGNORANDO los hijos. No burbujean desde los hijos.
    hoverAreaEnterLeave.addEventListener('mouseenter', () => {
        hoverEventResult.innerHTML = `<p style="color: darkcyan;">[mouseenter] Entró en el contenedor principal.</p>`;
    });
    hoverAreaEnterLeave.addEventListener('mouseleave', () => {
        hoverEventResult.innerHTML = `<p style="color: darkcyan;">[mouseleave] Salió del contenedor principal.</p>`;
    });

    hoverEventResult.innerHTML = "<p><em>Mueve el mouse sobre los cuadros y sus hijos.</em></p>";
});


/**
 * 3.3 Arrastrar y Soltar con eventos del ratón
 * Este bloque implementa una funcionalidad básica de arrastrar y soltar (Drag and Drop)
 * utilizando los eventos 'mousedown', 'mousemove' y 'mouseup'. Permite mover un elemento
 * por la pantalla y soltarlo en una zona específica, cambiando su apariencia.
 *
 * Aprendizaje: Cómo simular la funcionalidad de arrastrar y soltar gestionando las
 * coordenadas del mouse, aplicando estilos dinámicamente y usando 'preventDefault()'
 * para evitar comportamientos no deseados del navegador.
 */
// TEMA: 3.3 Arrastrar y Soltar con eventos del ratón
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const draggableBox = document.getElementById('draggableBox');
    const dropzoneArea = document.getElementById('dropzoneArea');
    const dragDropResult = document.getElementById('dragDropResult');

    let isDragging = false;
    let offsetX, offsetY; // Coordenadas relativas del mouse al inicio del arrastre

    // Evento 'mousedown' en el elemento arrastrable
    draggableBox.addEventListener('mousedown', (e) => {
        isDragging = true;
        // Calcula el desplazamiento del mouse dentro de la caja arrastrable
        offsetX = e.clientX - draggableBox.getBoundingClientRect().left;
        offsetY = e.clientY - draggableBox.getBoundingClientRect().top;

        // Cambia el cursor para indicar que se está arrastrando
        draggableBox.style.cursor = 'grabbing';
        draggableBox.style.position = 'absolute'; // Necesario para mover con top/left
        draggableBox.style.zIndex = '1000'; // Asegura que esté por encima de otros elementos

        dragDropResult.innerHTML = "<p>¡Arrastrando el cuadro!</p>";
        console.log('Inicio de arrastre.');
    });

    // Evento 'mousemove' en el documento para seguir el mouse por toda la pantalla
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return; // Si no estamos arrastrando, no hacemos nada

        // Actualiza la posición de la caja arrastrable
        draggableBox.style.left = (e.clientX - offsetX) + 'px';
        draggableBox.style.top = (e.clientY - offsetY) + 'px';

        // Comprueba si el elemento arrastrado está sobre la zona de soltado
        const dropzoneRect = dropzoneArea.getBoundingClientRect();
        const draggableRect = draggableBox.getBoundingClientRect();

        if (
            draggableRect.left < dropzoneRect.right &&
            draggableRect.right > dropzoneRect.left &&
            draggableRect.top < dropzoneRect.bottom &&
            draggableRect.bottom > dropzoneRect.top
        ) {
            dropzoneArea.classList.add('hovered');
        } else {
            dropzoneArea.classList.remove('hovered');
        }
    });

    // Evento 'mouseup' en el documento para detener el arrastre en cualquier lugar
    document.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;

        draggableBox.style.cursor = 'grab'; // Restaura el cursor

        // Comprobamos si se soltó sobre la dropzone
        const dropzoneRect = dropzoneArea.getBoundingClientRect();
        const draggableRect = draggableBox.getBoundingClientRect();

        if (
            draggableRect.left < dropzoneRect.right &&
            draggableRect.right > dropzoneRect.left &&
            draggableRect.top < dropzoneRect.bottom &&
            draggableRect.bottom > dropzoneRect.top
        ) {
            dragDropResult.innerHTML = "<p style='color: green;'>¡Cuadro soltado en la zona de destino!</p>";
            dropzoneArea.classList.remove('hovered');
            draggableBox.style.backgroundColor = '#4CAF50'; // Cambiar color al soltar
            draggableBox.textContent = "¡Soltado!";
        } else {
            dragDropResult.innerHTML = "<p style='color: orange;'>Cuadro soltado fuera de la zona.</p>";
            draggableBox.style.backgroundColor = '#d81b60'; // Restaurar color si se suelta fuera
            draggableBox.textContent = "Arrastrame";
        }
        console.log('Fin de arrastre.');
    });
});


/**
 * 3.4 Eventos de puntero
 * Los eventos de puntero ('pointerdown', 'pointermove', 'pointerup', etc.) son eventos
 * más modernos que unifican las interacciones del usuario, independientemente de si
 * provienen de un mouse, un lápiz (stylus) o una pantalla táctil.
 *
 * Aprendizaje: Usar un solo conjunto de eventos para manejar diversas formas de entrada,
 * simplificando la lógica para dispositivos con diferentes tipos de puntero.
 * El objeto 'event' también tiene propiedades específicas como 'pointerType'.
 */
// TEMA: 3.4 Eventos de puntero
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const pointerEventArea = document.getElementById('pointerEventArea');
    const pointerEventResult = document.getElementById('pointerEventResult');

    // Evento 'pointerdown': Se dispara cuando un puntero se activa sobre un elemento.
    pointerEventArea.addEventListener('pointerdown', (event) => {
        pointerEventResult.innerHTML = `<p style="color: blue;">Pointer DOWN. Tipo: ${event.pointerType}</p>`;
        console.log('Pointer Down:', event);
    });

    // Evento 'pointerup': Se dispara cuando un puntero se desactiva sobre un elemento.
    pointerEventArea.addEventListener('pointerup', (event) => {
        pointerEventResult.innerHTML = `<p style="color: green;">Pointer UP. Tipo: ${event.pointerType}</p>`;
        console.log('Pointer Up:', event);
    });

    // Evento 'pointermove': Se dispara cuando un puntero cambia de coordenadas sobre un elemento.
    pointerEventArea.addEventListener('pointermove', (event) => {
        // Para evitar un spam excesivo en el resultado, solo actualizamos en el console.
        // pointerEventResult.innerHTML = `<p>Pointer MOVE. Coords: (${event.clientX}, ${event.clientY}). Tipo: ${event.pointerType}</p>`;
        // console.log('Pointer Move:', event.target.nodeName, event.pointerType);
    });

    // Evento 'pointerenter': Cuando el puntero entra en la región de un hit test del elemento.
    pointerEventArea.addEventListener('pointerenter', (event) => {
        pointerEventResult.innerHTML += `<p style="color: purple;">Pointer ENTER. Tipo: ${event.pointerType}</p>`;
    });

    // Evento 'pointerleave': Cuando el puntero sale de la región de un hit test del elemento.
    pointerEventArea.addEventListener('pointerleave', (event) => {
        pointerEventResult.innerHTML += `<p style="color: maroon;">Pointer LEAVE. Tipo: ${event.pointerType}</p>`;
    });

    pointerEventResult.innerHTML = "<p><em>Interactúa con el área (clic, toque, arrastre) para ver los eventos de puntero.</em></p>";
});


/**
 * 3.5 Teclado: keydown y keyup
 * Este bloque explora los eventos de teclado 'keydown' y 'keyup'.
 * 'keydown' se dispara cuando una tecla es presionada.
 * 'keyup' se dispara cuando una tecla es liberada.
 * Se pueden obtener la tecla presionada (event.key) y su código (event.code),
 * así como saber si se presionaron teclas modificadoras (Shift, Ctrl, Alt).
 *
 * Aprendizaje: Cómo capturar la entrada del teclado, diferenciar entre presionar
 * y soltar una tecla, y obtener información detallada sobre la tecla y el estado
 * de las teclas modificadoras.
 */
// TEMA: 3.5 Teclado: keydown y keyup
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const keyboardEventArea = document.getElementById('keyboardEventArea');
    const keyboardEventResult = document.getElementById('keyboardEventResult');

    // Para que el div pueda recibir eventos de teclado, debe ser enfocable (tabindex="0")
    // y el usuario debe hacer clic en él primero.
    keyboardEventArea.focus(); // Intentar enfocar al cargar la página (puede que el usuario necesite hacer clic)

    // Evento 'keydown': Se dispara cuando una tecla se presiona.
    keyboardEventArea.addEventListener('keydown', (event) => {
        keyboardEventResult.innerHTML = `<p style="color: darkblue;">KEYDOWN: Tecla '${event.key}' (Código: '${event.code}')</p>`;
        keyboardEventResult.innerHTML += `<p>Modificadores: Shift=${event.shiftKey}, Ctrl=${event.ctrlKey}, Alt=${event.altKey}</p>`;
        console.log('Key Down:', event);

        // Ejemplo: Prevenir el comportamiento por defecto de la tecla espacio (scroll)
        if (event.code === 'Space') {
            event.preventDefault();
            keyboardEventResult.innerHTML += `<p style="color: red;">Espacio presionado (scroll prevenido).</p>`;
        }
    });

    // Evento 'keyup': Se dispara cuando una tecla se libera.
    keyboardEventArea.addEventListener('keyup', (event) => {
        keyboardEventResult.innerHTML += `<p style="color: darkgreen;">KEYUP: Tecla '${event.key}'</p>`;
        console.log('Key Up:', event);
    });

    keyboardEventResult.innerHTML = "<p><em>Haz clic en el cuadro de arriba y presiona teclas.</em></p>";
});


/**
 * 3.6 Desplazamiento (Scroll)
 * Este bloque demuestra cómo detectar el evento 'scroll' en el documento.
 * El evento 'scroll' se dispara cuando el contenido de un elemento (o del documento)
 * es desplazado. Es útil para cargar contenido dinámicamente, animar elementos
 * al hacer scroll o mostrar/ocultar botones como "ir arriba".
 *
 * Aprendizaje: Detectar el desplazamiento de la página, contar las veces que
 * el usuario desplaza y cómo se puede usar para interacciones dinámicas.
 * Es importante tener en cuenta que este evento puede dispararse muchas veces,
 * por lo que a menudo se "debouncea" o "throttlea" para optimizar el rendimiento.
 */
// TEMA: 3.6 Desplazamiento (Scroll)
// --------------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const scrollEventResult = document.getElementById('scrollEventResult');
    let scrollCount = 0;
    let lastScrollY = window.scrollY; // Para detectar la dirección

    // Evento 'scroll' en el objeto window (para el desplazamiento de toda la página)
    window.addEventListener('scroll', () => {
        scrollCount++;
        const currentScrollY = window.scrollY;
        let direction = '';

        if (currentScrollY > lastScrollY) {
            direction = '(Hacia abajo)';
        } else if (currentScrollY < lastScrollY) {
            direction = '(Hacia arriba)';
        }

        scrollEventResult.innerHTML = `<p>Total de desplazamientos: ${scrollCount} ${direction}</p>`;
        scrollEventResult.innerHTML += `<p>Posición Y: ${currentScrollY.toFixed(0)}px</p>`;

        lastScrollY = currentScrollY; // Actualiza la última posición
        // console.log('Scroll event. Posición Y:', window.scrollY);
    });

    scrollEventResult.innerHTML = "<p><em>Desplaza esta página para ver el contador de scroll.</em></p>";
});