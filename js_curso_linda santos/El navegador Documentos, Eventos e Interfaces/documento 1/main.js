// main.js - Prácticas de JavaScript: Document Object Model (DOM)

// Esperar a que el DOM esté completamente cargado antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', () => {

    // TEMA: 1.1 Entorno del navegador, especificaciones — 20/10/2025
    // Este bloque introduce el concepto del entorno del navegador donde se ejecuta JavaScript.
    // El navegador proporciona el objeto global 'window' y el objeto 'document' para interactuar con el HTML.
    // Aprendimos que JavaScript en el navegador sigue estándares como ECMAScript y las APIs Web (DOM, Fetch, etc.).
    console.log("--- 1.1 Entorno del navegador, especificaciones ---");
    console.log("El objeto 'window' representa la ventana del navegador:", window);
    console.log("El objeto 'document' representa el contenido HTML de la página:", document);
    const output1_1 = document.getElementById('output-1-1');
    if (output1_1) {
        output1_1.innerHTML = `
            <p>Revisa la consola (F12) para ver los objetos 'window' y 'document'.</p>
            <p>JavaScript se ejecuta en el 'motor' del navegador.</p>
        `;
    }


    // TEMA: 1.2 Árbol del Modelo de Objetos del Documento (DOM) — 20/10/2025
    // Este bloque explica cómo el navegador transforma un documento HTML en un árbol de objetos, el DOM.
    // Cada etiqueta HTML se convierte en un nodo del árbol, permitiendo a JavaScript acceder y manipular la estructura.
    // Aprendimos que el 'document' es la raíz de este árbol y los elementos son nodos con propiedades y métodos.
    console.log("\n--- 1.2 Árbol del Modelo de Objetos del Documento (DOM) ---");
    const bodyElement = document.body;
    console.log("El elemento body es un nodo en el DOM:", bodyElement);
    console.log("El primer hijo del body (probablemente el header) es:", bodyElement.firstElementChild);

    const section1_2 = document.getElementById('tema-1-2');
    if (section1_2) {
        const nestedDiv = document.getElementById('nested-div-1-2');
        console.log("Div anidado en la sección 1.2:", nestedDiv);
        console.log("Padre del div anidado:", nestedDiv.parentNode);
        console.log("Tipo de nodo del div anidado:", nestedDiv.nodeType); // 1 para Elemento
        console.log("Nombre de etiqueta del div anidado:", nestedDiv.nodeName); // DIV
    }


    // TEMA: 1.3 Recorriendo el DOM — 20/10/2025
    // Este bloque demuestra cómo moverse a través de los nodos del DOM utilizando propiedades como parentNode, children, firstElementChild, lastElementChild, nextElementSibling, previousElementSibling.
    // Aprendimos la importancia de distinguir entre nodos de elemento y otros tipos de nodos (texto, comentario) al usar Element.
    console.log("\n--- 1.3 Recorriendo el DOM ---");
    const output1_3 = document.getElementById('output-1-3');
    if (output1_3) {
        console.log("Padre de output1_3:", output1_3.parentNode);
        console.log("Hijos de output1_3 (incluyendo texto y comentarios si existen):", output1_3.childNodes);
        console.log("Hijos de ELEMENTO de output1_3:", output1_3.children);

        const firstP = output1_3.firstElementChild; // Primer <p>
        if (firstP) {
            console.log("Primer elemento hijo:", firstP);
            console.log("Siguiente elemento hermano:", firstP.nextElementSibling); // Segundo <p>
            console.log("Último elemento hijo:", output1_3.lastElementChild); // El <span>
        }
    }


    // TEMA: 1.4 Buscar: getElement*, querySelector* — 20/10/2025
    // Este bloque muestra las diferentes maneras de encontrar elementos en el DOM.
    // getElementById, getElementsByClassName, getElementsByTagName devuelven colecciones "vivas" o un único elemento.
    // querySelector y querySelectorAll permiten usar selectores CSS y devuelven un NodeList "estático" o un único elemento.
    // Aprendimos que querySelector/All son más flexibles pero getElementById es más rápido si se busca por ID.
    console.log("\n--- 1.4 Buscar: getElement*, querySelector* ---");
    const output1_4 = document.getElementById('output-1-4');

    // Buscar por ID
    const uniqueDiv = document.getElementById('unique-id-search');
    console.log("Elemento con ID 'unique-id-search':", uniqueDiv);

    // Buscar por clase
    const searchItems = document.getElementsByClassName('search-item');
    console.log("Elementos con clase 'search-item' (HTMLCollection):", searchItems);
    console.log("Primer elemento con clase 'search-item':", searchItems[0]);

    // Buscar por etiqueta
    const paragraphs = document.getElementsByTagName('p');
    console.log("Todos los párrafos en el documento (HTMLCollection):", paragraphs);

    // Usando querySelector (primer elemento que coincida)
    const firstSearchItemQS = document.querySelector('.search-item');
    console.log("Primer '.search-item' con querySelector:", firstSearchItemQS);

    // Usando querySelectorAll (todos los elementos que coincidan)
    const allSearchItemsQS = document.querySelectorAll('.search-item');
    console.log("Todos los '.search-item' con querySelectorAll (NodeList):", allSearchItemsQS);

    if (output1_4) {
        output1_4.innerHTML += `<p>Se encontraron ${searchItems.length} elementos con clase 'search-item'.</p>`;
        output1_4.innerHTML += `<p>El div con ID 'unique-id-search' tiene el texto: "${uniqueDiv ? uniqueDiv.textContent : 'No encontrado'}"</p>`;
    }


    // TEMA: 1.5 Propiedades del nodo: tipo, etiqueta y contenido — 20/10/2025
    // Este bloque explora las propiedades básicas de los nodos DOM.
    // nodeType, nodeName (o tagName para elementos), textContent y innerHTML.
    // Aprendimos que textContent devuelve solo el texto, mientras que innerHTML devuelve el HTML interno.
    console.log("\n--- 1.5 Propiedades del nodo: tipo, etiqueta y contenido ---");
    const nodePropertiesP = document.getElementById('node-properties-p');
    if (nodePropertiesP) {
        console.log("Elemento 'nodePropertiesP':", nodePropertiesP);
        console.log("nodeType:", nodePropertiesP.nodeType); // 1 para elemento
        console.log("nodeName:", nodePropertiesP.nodeName); // P
        console.log("tagName:", nodePropertiesP.tagName);   // P (igual que nodeName para elementos)
        console.log("textContent:", nodePropertiesP.textContent); // Solo el texto
        console.log("innerHTML:", nodePropertiesP.innerHTML);     // HTML interno

        const output1_5 = document.getElementById('output-1-5');
        if (output1_5) {
            output1_5.innerHTML = `
                <p><strong>nodeType:</strong> ${nodePropertiesP.nodeType}</p>
                <p><strong>tagName:</strong> ${nodePropertiesP.tagName}</p>
                <p><strong>textContent:</strong> "${nodePropertiesP.textContent}"</p>
                <p><strong>innerHTML:</strong> "${nodePropertiesP.innerHTML}"</p>
                <p>Cambiando innerHTML a <em>Nuevo Contenido</em>.</p>
            `;
            // Cambiar el contenido de innerHTML
            setTimeout(() => {
                nodePropertiesP.innerHTML = "Este párrafo tiene <em>Nuevo Contenido</em> ahora.";
                output1_5.innerHTML += `<p><strong>innerHTML modificado:</strong> "${nodePropertiesP.innerHTML}"</p>`;
            }, 1000);
        }
    }


    // TEMA: 1.6 Atributos y propiedades — 20/10/2025
    // Este bloque diferencia entre los atributos definidos en el HTML y las propiedades del objeto DOM.
    // Los atributos HTML son cadenas de texto, las propiedades DOM son valores de JS (booleanos, strings, etc.).
    // getAttribute/setAttribute/removeAttribute para atributos HTML. Acceso directo (element.property) para propiedades.
    // Aprendimos que los atributos data-* se acceden vía dataset.
    console.log("\n--- 1.6 Atributos y propiedades ---");
    const myInput = document.getElementById('myInput');
    if (myInput) {
        console.log("Elemento input:", myInput);

        // Accediendo a atributos HTML
        console.log("Atributo 'value' (HTML):", myInput.getAttribute('value')); // "Valor inicial"
        console.log("Atributo 'type' (HTML):", myInput.getAttribute('type'));   // "text"
        console.log("Atributo 'data-custom' (HTML):", myInput.getAttribute('data-custom')); // "Dato personalizado"

        // Accediendo a propiedades DOM
        console.log("Propiedad 'value' (DOM):", myInput.value); // "Valor inicial"
        console.log("Propiedad 'type' (DOM):", myInput.type);   // "text"
        console.log("Propiedad 'checked' (DOM - para checkbox):", myInput.checked); // false (no es checkbox)

        // Propiedad dataset para atributos data-*
        console.log("Propiedad 'dataset' para data-custom:", myInput.dataset.custom); // "Dato personalizado"

        // Modificando atributos y propiedades
        myInput.value = "Nuevo valor de propiedad"; // Cambia la propiedad DOM
        myInput.setAttribute('value', 'Valor HTML actualizado'); // Cambia el atributo HTML
        myInput.setAttribute('placeholder', 'Escribe algo...'); // Añade un nuevo atributo HTML
        myInput.dataset.newAttr = "Otro dato"; // Añade un nuevo atributo data-*

        console.log("Valor después de cambios (propiedad):", myInput.value); // "Nuevo valor de propiedad"
        console.log("Valor después de cambios (atributo):", myInput.getAttribute('value')); // "Valor HTML actualizado"
        console.log("Placeholder añadido:", myInput.placeholder); // "Escribe algo..."
        console.log("Nuevo data-newAttr:", myInput.dataset.newAttr);

        const output1_6 = document.getElementById('output-1-6');
        if (output1_6) {
            output1_6.innerHTML += `
                <p>Input 'value' (propiedad): "${myInput.value}"</p>
                <p>Input 'value' (atributo): "${myInput.getAttribute('value')}"</p>
                <p>Input 'data-custom': "${myInput.dataset.custom}"</p>
                <p>Input 'placeholder': "${myInput.placeholder}"</p>
            `;
        }
    }


    // TEMA: 1.7 Modificando el documento — 20/10/2025
    // Este bloque ilustra cómo crear, insertar, eliminar, reemplazar y clonar elementos en el DOM.
    // Métodos como createElement, append, prepend, before, after, remove, replaceWith, cloneNode.
    // Aprendimos la importancia de cloneNode(true) para clonar con hijos y que insertAdjacentHTML permite insertar HTML en string.
    console.log("\n--- 1.7 Modificando el documento ---");
    const listToModify = document.getElementById('list-to-modify');
    const newElementsContainer = document.getElementById('new-elements-container');

    if (listToModify && newElementsContainer) {
        // 1. Crear un nuevo elemento
        const newItem = document.createElement('li');
        newItem.textContent = 'Nuevo elemento creado con JS';
        newItem.style.color = 'green';

        // 2. Añadir un elemento al final (append)
        listToModify.append(newItem);
        console.log("Elemento añadido al final de la lista.");

        // 3. Añadir un elemento al principio (prepend)
        const firstItem = document.createElement('li');
        firstItem.textContent = 'Primer elemento con prepend';
        firstItem.style.fontWeight = 'bold';
        listToModify.prepend(firstItem);
        console.log("Elemento añadido al principio de la lista.");

        // 4. Insertar antes/después de un elemento existente
        const thirdItem = document.createElement('li');
        thirdItem.textContent = 'Insertado después del segundo original';
        thirdItem.style.fontStyle = 'italic';
        // El segundo elemento original es listToModify.children[2] (el que era "Elemento original 2")
        if (listToModify.children.length > 2) {
            listToModify.children[2].after(thirdItem);
            console.log("Elemento insertado después de 'Elemento original 2'.");
        }

        // 5. Eliminar un elemento
        // Vamos a eliminar el "Elemento original 1" (ahora en la posición 1 después del prepend)
        if (listToModify.children.length > 1) {
            listToModify.children[1].remove();
            console.log("Elemento 'Elemento original 1' eliminado.");
        }

        // 6. Reemplazar un elemento
        const replacedItem = document.createElement('li');
        replacedItem.textContent = 'Elemento Reemplazado';
        replacedItem.style.backgroundColor = 'yellow';
        // Reemplazaremos el "Primer elemento con prepend"
        if (listToModify.firstElementChild) {
            listToModify.firstElementChild.replaceWith(replacedItem);
            console.log("El primer elemento fue reemplazado.");
        }

        // 7. Clonar un elemento
        const clonedList = listToModify.cloneNode(true); // Clonar con todos sus hijos
        clonedList.id = 'cloned-list'; // Cambiar ID para evitar duplicados
        clonedList.querySelectorAll('li').forEach(li => li.style.color = 'blue');
        const cloneTitle = document.createElement('h4');
        cloneTitle.textContent = 'Lista Clonada:';
        newElementsContainer.append(cloneTitle, clonedList);
        console.log("Lista clonada y añadida al contenedor de nuevos elementos.");

        // 8. insertAdjacentHTML
        newElementsContainer.insertAdjacentHTML('beforeend', '<p style="color: purple;">Este párrafo fue insertado con <strong>insertAdjacentHTML</strong>.</p>');
        console.log("Párrafo insertado con insertAdjacentHTML.");

        const output1_7 = document.getElementById('output-1-7');
        if (output1_7) {
            output1_7.innerHTML = `
                <p>Lista modificada:</p>
                ${listToModify.outerHTML}
                <p>Contenedor de nuevos elementos:</p>
                ${newElementsContainer.outerHTML}
                <p class="note">Observa cómo la lista original y el contenedor de nuevos elementos han cambiado.</p>
            `;
        }
    }


    // TEMA: 1.8 Estilos y clases — 20/10/2025
    // Este bloque demuestra cómo manipular los estilos CSS de los elementos y sus clases.
    // element.style para estilos en línea, classList para manipular clases (add, remove, toggle, contains).
    // Aprendimos que element.style.property accede a propiedades CSS en camelCase (backgroundColor en vez de background-color).
    console.log("\n--- 1.8 Estilos y clases ---");
    const styledParagraph = document.getElementById('styled-paragraph');

    if (styledParagraph) {
        console.log("Párrafo para estilos:", styledParagraph);

        // 1. Modificar estilos en línea
        styledParagraph.style.backgroundColor = '#f8bbd0'; // color rosa claro
        styledParagraph.style.padding = '10px';
        styledParagraph.style.borderRadius = '5px';
        console.log("Estilos en línea aplicados.");

        // 2. Manipular clases con classList
        console.log("Clases actuales:", styledParagraph.classList);
        styledParagraph.classList.add('highlight'); // Añadir clase
        console.log("Clase 'highlight' añadida:", styledParagraph.classList);

        styledParagraph.classList.remove('initial-class'); // Eliminar clase
        console.log("Clase 'initial-class' eliminada:", styledParagraph.classList);

        // Crear una nueva clase CSS para probar el toggle
        const styleSheet = document.styleSheets[0]; // Acceder a la primera hoja de estilos
        if (styleSheet) {
            styleSheet.insertRule('.active-state { border: 2px solid #d81b60; font-weight: bold; }', styleSheet.cssRules.length);
        }

        setInterval(() => {
            styledParagraph.classList.toggle('active-state'); // Alternar clase cada 2 segundos
            const hasClass = styledParagraph.classList.contains('active-state');
            console.log(`Clase 'active-state' está ${hasClass ? 'activa' : 'inactiva'}.`);
        }, 2000);

        const output1_8 = document.getElementById('output-1-8');
        if (output1_8) {
            output1_8.innerHTML = `<p>El párrafo superior está cambiando sus clases cada 2 segundos y tiene estilos aplicados.</p>`;
        }
    }


    // TEMA: 1.9 Tamaño de elementos y desplazamiento — 20/10/2025
    // Este bloque explora las propiedades de tamaño y desplazamiento de los elementos.
    // clientWidth/clientHeight (área visible interna sin bordes ni scrollbar), offsetWidth/offsetHeight (tamaño total, incluyendo padding y bordes).
    // scrollWidth/scrollHeight (contenido total, incluyendo área no visible por scroll), scrollTop/scrollLeft (posición del scroll).
    // Aprendimos la diferencia entre estas propiedades para obtener dimensiones exactas y la posición de desplazamiento interno.
    console.log("\n--- 1.9 Tamaño de elementos y desplazamiento ---");
    const output1_9 = document.getElementById('output-1-9');
    if (output1_9) {
        console.log("Div de ejemplo 1.9:", output1_9);
        console.log("clientWidth (ancho sin bordes/scrollbar):", output1_9.clientWidth, "px");
        console.log("clientHeight (alto sin bordes/scrollbar):", output1_9.clientHeight, "px");
        console.log("offsetWidth (ancho total con padding y bordes):", output1_9.offsetWidth, "px");
        console.log("offsetHeight (alto total con padding y bordes):", output1_9.offsetHeight, "px");
        console.log("scrollWidth (ancho total del contenido):", output1_9.scrollWidth, "px");
        console.log("scrollHeight (alto total del contenido):", output1_9.scrollHeight, "px");
        console.log("scrollLeft (posición de scroll horizontal):", output1_9.scrollLeft, "px");
        console.log("scrollTop (posición de scroll vertical):", output1_9.scrollTop, "px");

        // Simular scroll y observar cambios
        output1_9.scrollTop = 20; // Desplazar 20px hacia abajo
        output1_9.scrollLeft = 10; // Desplazar 10px a la derecha

        output1_9.innerHTML += `
            <p><strong>clientWidth:</strong> ${output1_9.clientWidth}px</p>
            <p><strong>offsetHeight:</strong> ${output1_9.offsetHeight}px</p>
            <p><strong>scrollWidth:</strong> ${output1_9.scrollWidth}px</p>
            <p><strong>scrollHeight:</strong> ${output1_9.scrollHeight}px</p>
            <p><strong>scrollTop (después de forzar):</strong> ${output1_9.scrollTop}px</p>
            <p class="note">Prueba a hacer scroll en el cuadro para ver cómo cambian scrollTop/Left en la consola.</p>
        `;

        output1_9.addEventListener('scroll', () => {
            console.log(`Scroll en div 1.9: scrollTop=${output1_9.scrollTop}, scrollLeft=${output1_9.scrollLeft}`);
        });
    }


    // TEMA: 1.10 Tamaño de ventana y desplazamiento — 20/10/2025
    // Este bloque se centra en las dimensiones del viewport del navegador y el desplazamiento de la página.
    // window.innerWidth/innerHeight (tamaño del viewport sin barras de desplazamiento).
    // document.documentElement.clientWidth/clientHeight (tamaño del viewport, incluyendo scrollbar en algunos casos).
    // window.pageXOffset/pageYOffset (o window.scrollX/scrollY) para la posición de scroll de la página.
    // Aprendimos a usar estas propiedades para adaptar el contenido o ejecutar acciones basadas en el tamaño o desplazamiento de la ventana.
    console.log("\n--- 1.10 Tamaño de ventana y desplazamiento ---");
    const output1_10 = document.getElementById('output-1-10');
    if (output1_10) {
        const updateWindowInfo = () => {
            console.log("--- Información de la ventana ---");
            console.log("window.innerWidth (ancho del viewport):", window.innerWidth, "px");
            console.log("window.innerHeight (alto del viewport):", window.innerHeight, "px");
            console.log("document.documentElement.clientWidth:", document.documentElement.clientWidth, "px");
            console.log("document.documentElement.clientHeight:", document.documentElement.clientHeight, "px");
            console.log("window.pageXOffset (scroll horizontal):", window.pageXOffset, "px");
            console.log("window.pageYOffset (scroll vertical):", window.pageYOffset, "px");

            output1_10.innerHTML = `
                <p><strong>Ancho del viewport:</strong> ${window.innerWidth}px</p>
                <p><strong>Alto del viewport:</strong> ${window.innerHeight}px</p>
                <p><strong>Scroll vertical de la página:</strong> ${window.pageYOffset}px</p>
                <p class="note">Redimensiona la ventana del navegador y/o haz scroll para ver cómo estos valores cambian en la consola.</p>
            `;
        };

        updateWindowInfo(); // Llamada inicial
        window.addEventListener('resize', updateWindowInfo); // Actualizar al redimensionar
        window.addEventListener('scroll', updateWindowInfo); // Actualizar al hacer scroll
    }


    // TEMA: 1.11 Coordenadas — 20/10/2025
    // Este bloque explica cómo obtener las coordenadas de un elemento en la página.
    // getBoundingClientRect() devuelve un objeto DOMRect con propiedades como top, left, right, bottom, width, height.
    // Estas coordenadas son relativas al viewport.
    // Aprendimos que para obtener coordenadas relativas al documento, debemos sumar el scroll (pageXOffset/pageYOffset).
    console.log("\n--- 1.11 Coordenadas ---");
    const coordButton = document.getElementById('coord-button');
    const output1_11 = document.getElementById('output-1-11');

    if (coordButton && output1_11) {
        coordButton.addEventListener('click', () => {
            const rect = coordButton.getBoundingClientRect();
            console.log("--- Coordenadas del botón ---");
            console.log("getBoundingClientRect():", rect);
            console.log("Coordenada top (relativa al viewport):", rect.top, "px");
            console.log("Coordenada left (relativa al viewport):", rect.left, "px");
            console.log("Ancho del botón:", rect.width, "px");
            console.log("Alto del botón:", rect.height, "px");

            // Coordenadas relativas al documento
            const coordDocTop = rect.top + window.pageYOffset;
            const coordDocLeft = rect.left + window.pageXOffset;
            console.log("Coordenada top (relativa al documento):", coordDocTop, "px");
            console.log("Coordenada left (relativa al documento):", coordDocLeft, "px");

            output1_11.innerHTML = `
                <p><strong>Coordenadas del botón (relativas al viewport):</strong></p>
                <ul>
                    <li>Top: ${rect.top.toFixed(2)}px</li>
                    <li>Left: ${rect.left.toFixed(2)}px</li>
                    <li>Ancho: ${rect.width.toFixed(2)}px</li>
                    <li>Alto: ${rect.height.toFixed(2)}px</li>
                </ul>
                <p><strong>Coordenadas del botón (relativas al documento):</strong></p>
                <ul>
                    <li>Top: ${coordDocTop.toFixed(2)}px</li>
                    <li>Left: ${coordDocLeft.toFixed(2)}px</li>
                </ul>
                <p class="note">Las coordenadas relativas al viewport cambian al hacer scroll, mientras que las relativas al documento se mantienen fijas.</p>
            `;
        });
    }

}); // Fin de DOMContentLoaded