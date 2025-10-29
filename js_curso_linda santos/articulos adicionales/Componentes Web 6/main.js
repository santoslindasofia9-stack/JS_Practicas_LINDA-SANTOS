// TEMA: 6.1 Desde la altura orbital — 18/05/2024
// Este bloque introduce la idea general de los Web Components:
// un conjunto de tecnologías que permiten crear componentes HTML reutilizables
// y encapsulados. Son útiles para la modularidad y el aislamiento.
// Los tres pilares principales son: Custom Elements, Shadow DOM y HTML Templates.
console.log("6.1 Desde la altura orbital - Iniciando exploración de Web Components.");
// No hay código ejecutable directo para este tema, es más conceptual.
// Las siguientes secciones implementarán los conceptos.


// TEMA: 6.2 Elementos personalizados — 18/05/2024
// Este bloque demuestra cómo crear y registrar un elemento HTML personalizado.
// Usamos la clase `HTMLElement` como base y el método `customElements.define()`.

// --- Elemento personalizado simple: <mi-saludo> ---
// Definimos una clase para nuestro elemento personalizado.
class MiSaludo extends HTMLElement {
    // El constructor se llama cuando se crea una instancia del elemento.
    constructor() {
        super(); // Siempre llamar a super() en el constructor.
        console.log("MiSaludo: Constructor llamado.");
        // Adjuntamos un Shadow DOM para encapsular su contenido.
        // open: el Shadow DOM puede ser accedido desde JavaScript externo.
        // closed: el Shadow DOM NO puede ser accedido desde JavaScript externo.
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Creamos y añadimos elementos al Shadow DOM.
        const p = document.createElement('p');
        // Obtenemos el atributo 'nombre' o usamos un valor predeterminado.
        const nombre = this.getAttribute('nombre') || 'Invitado';
        p.textContent = `¡Hola, ${nombre} desde mi-saludo!`;

        const style = document.createElement('style');
        style.textContent = `
            p {
                color: purple;
                font-family: sans-serif;
                border: 1px solid violet;
                padding: 10px;
                background-color: #f0e6fa;
                border-radius: 5px;
            }
        `;
        shadowRoot.appendChild(style);
        shadowRoot.appendChild(p);
    }

    // `connectedCallback` se invoca cuando el elemento es añadido al DOM del documento.
    connectedCallback() {
        console.log("MiSaludo: Elemento añadido al DOM.");
    }

    // `disconnectedCallback` se invoca cuando el elemento es removido del DOM del documento.
    disconnectedCallback() {
        console.log("MiSaludo: Elemento removido del DOM.");
    }

    // `attributeChangedCallback` se invoca cuando uno de los atributos observados cambia.
    // Es necesario definir `observedAttributes` para que esto funcione.
    static get observedAttributes() {
        return ['nombre']; // Observamos el atributo 'nombre'.
    }

    attributeChangedCallback(name, oldValue, newValue) {
        console.log(`MiSaludo: Atributo ${name} ha cambiado de ${oldValue} a ${newValue}.`);
        if (name === 'nombre' && oldValue !== newValue) {
            // Si el nombre cambia, actualizamos el contenido del Shadow DOM.
            const p = this.shadowRoot.querySelector('p');
            if (p) {
                p.textContent = `¡Hola, ${newValue} desde mi-saludo!`;
            }
        }
    }
}

// Registramos nuestro elemento personalizado. El nombre debe contener un guion.
customElements.define('mi-saludo', MiSaludo);

// --- Elemento personalizado con atributos: <mi-card> ---
// Este componente demuestra el uso de atributos para pasar datos y cómo acceder a ellos.
class MiCard extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        // Obtenemos los atributos 'titulo' y 'contenido'.
        const titulo = this.getAttribute('titulo') || 'Sin Título';
        const contenido = this.getAttribute('contenido') || 'Sin Contenido';

        shadowRoot.innerHTML = `
            <style>
                .card {
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    padding: 15px;
                    margin: 10px 0;
                    background-color: #f9f9f9;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                    font-family: Arial, sans-serif;
                }
                .card-title {
                    color: #333;
                    font-size: 1.2em;
                    margin-bottom: 10px;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 5px;
                }
                .card-content {
                    color: #555;
                }
            </style>
            <div class="card">
                <h4 class="card-title">${titulo}</h4>
                <p class="card-content">${contenido}</p>
            </div>
        `;
    }
}
customElements.define('mi-card', MiCard);


// TEMA: 6.3 Shadow DOM — 18/05/2024
// Este bloque profundiza en el Shadow DOM, mostrando cómo encapsular estilos y estructura
// dentro de un elemento para que no afecte ni sea afectado por el DOM principal.

// Obtenemos el contenedor donde adjuntaremos el Shadow DOM.
const shadowHost = document.getElementById('shadow-host-ejemplo');

// Adjuntamos un Shadow DOM al contenedor.
// 'mode: open' significa que se puede acceder al Shadow DOM desde JavaScript externo.
const shadowRoot = shadowHost.attachShadow({ mode: 'open' });

// Añadimos contenido HTML y CSS dentro del Shadow DOM.
// Estos estilos solo aplicarán a los elementos dentro de este Shadow DOM.
shadowRoot.innerHTML = `
    <style>
        p {
            color: red; /* Este color solo afecta a los 'p' dentro de este Shadow DOM */
            font-size: 1.1em;
        }
        button {
            background-color: blue;
            color: white;
            padding: 8px 12px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-top: 10px;
        }
        button:hover {
            background-color: darkblue;
        }
    </style>
    <p>¡Hola desde Shadow DOM!</p>
    <button>Haz clic en Shadow!</button>
`;

// Podemos interactuar con los elementos dentro del Shadow DOM desde el script.
const shadowButton = shadowRoot.querySelector('button');
shadowButton.addEventListener('click', () => {
    alert('¡Clic detectado dentro del Shadow DOM!');
    console.log('Botón dentro del Shadow DOM clicado.');
});
console.log("6.3 Shadow DOM: Contenido y estilos encapsulados en #shadow-host-ejemplo.");


// TEMA: 6.4 Elemento template — 18/05/2024
// Este bloque explica y demuestra el uso de la etiqueta <template>.
// Un <template> contiene un fragmento de HTML que no se renderiza inicialmente,
// pero puede ser clonado e insertado en el DOM cuando sea necesario.

// Creamos un elemento template dinámicamente o lo obtenemos del HTML.
const templateElement = document.createElement('template');
templateElement.innerHTML = `
    <style>
        .template-content {
            background-color: #e0f7fa; /* Azul muy claro */
            border: 1px solid #00bcd4; /* Cian */
            padding: 15px;
            margin-top: 10px;
            border-radius: 5px;
        }
        h4 {
            color: #00838f; /* Cian oscuro */
        }
    </style>
    <div class="template-content">
        <h4>Contenido desde el template!</h4>
        <p>Este párrafo es parte del contenido del template.</p>
        <p>Se clona y se inserta en el DOM.</p>
    </div>
`;

// Obtenemos el contenido del template. `content` es un DocumentFragment.
const templateContent = templateElement.content;

// Clonamos el contenido del template para poder usarlo.
// `true` para clonar profundamente (incluyendo todos los hijos).
const clonedContent = templateContent.cloneNode(true);

// Añadimos el contenido clonado a un contenedor en el DOM principal.
const templateContainer = document.getElementById('template-ejemplo-container');
templateContainer.appendChild(clonedContent);

// También podemos usar un template con Shadow DOM para un Custom Element.
// Ejemplo: un Custom Element que usa un template para su Shadow DOM.
class MiComponenteConTemplate extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });
        // Clonamos el contenido del template y lo adjuntamos al Shadow DOM.
        shadowRoot.appendChild(templateElement.content.cloneNode(true));
    }
}
customElements.define('mi-componente-con-template', MiComponenteConTemplate);
// Si quisieras usarlo en el HTML: <mi-componente-con-template></mi-componente-con-template>
console.log("6.4 Elemento template: Contenido de template insertado en #template-ejemplo-container.");


// TEMA: 6.5 Shadow DOM slots, composición — 18/05/2024
// Este bloque explora cómo usar el elemento <slot> dentro de un Shadow DOM
// para permitir la "proyección" de contenido del light DOM (DOM principal)
// hacia el Shadow DOM de un Custom Element.

class MiContenedorSlot extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        shadowRoot.innerHTML = `
            <style>
                .slot-wrapper {
                    border: 2px dashed #ff99cc; /* Rosa claro discontinuo */
                    padding: 20px;
                    margin-top: 20px;
                    background-color: #fff0f5; /* Lavanda Blush */
                    border-radius: 10px;
                }
                h3 {
                    color: #e60073; /* Rosa brillante */
                    margin-bottom: 15px;
                }
                .slot-content-default {
                    color: #555;
                    font-style: italic;
                    margin-top: 10px;
                }
                /* Estilos para el contenido proyectado en el slot de título */
                ::slotted(h4[slot="titulo"]) {
                    color: #800040; /* Tono de rosa oscuro */
                    border-bottom: 1px solid #ffcced;
                    padding-bottom: 5px;
                    margin-bottom: 10px;
                }
                /* Estilos para el contenido principal (slot sin nombre) */
                ::slotted(p:not([slot])) {
                    color: #007bff; /* Azul para párrafos sin slot específico */
                    background-color: #eaf6ff;
                    padding: 5px;
                    border-left: 3px solid #007bff;
                    margin-left: 5px;
                }
                /* Estilos para el slot de pie */
                ::slotted(span[slot="pie"]) {
                    display: block;
                    text-align: right;
                    font-size: 0.9em;
                    color: #888;
                    margin-top: 15px;
                    border-top: 1px dashed #ddd;
                    padding-top: 5px;
                }
            </style>
            <div class="slot-wrapper">
                <h3>Mi Contenedor con Slots</h3>
                <slot name="titulo"></slot> <!-- Slot con nombre para el título -->
                <div class="slot-content-default">
                    <p>Contenido principal (slot sin nombre):</p>
                    <slot></slot> <!-- Slot predeterminado (sin nombre) -->
                </div>
                <slot name="pie"></slot> <!-- Slot con nombre para el pie -->
                <p>Este es texto interno del Shadow DOM, no es parte de un slot.</p>
            </div>
        `;
    }
}

customElements.define('mi-contenedor-slot', MiContenedorSlot);
console.log("6.5 Shadow DOM slots: 'mi-contenedor-slot' demuestra la proyección de contenido.");


// TEMA: 6.6 Estilo Shadow DOM — 18/05/2024
// Este bloque se enfoca en cómo estilizar los elementos dentro del Shadow DOM
// y cómo interactúan (o no) con los estilos globales y las pseudo-clases especiales.

class MiEstiloShadow extends HTMLElement {
    constructor() {
        super();
        const shadowRoot = this.attachShadow({ mode: 'open' });

        shadowRoot.innerHTML = `
            <style>
                /* Estilos aplicados directamente dentro del Shadow DOM */
                .shadow-box {
                    border: 2px solid #a3e4d7; /* Verde agua */
                    padding: 15px;
                    margin: 10px 0;
                    background-color: #e0f2f7; /* Azul muy claro */
                    border-radius: 8px;
                }
                p {
                    color: #1a5276; /* Azul oscuro */
                    font-style: italic;
                }
                button {
                    background-color: #28a745; /* Verde Bootstrap */
                    color: white;
                    padding: 8px 12px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    margin-top: 10px;
                }
                /* ::slotted() - Estiliza el contenido proyectado desde el light DOM */
                /* Aquí, afectamos un span con la clase 'slotted-span' que viene de afuera */
                ::slotted(.slotted-span) {
                    color: #dc3545; /* Rojo */
                    font-weight: bold;
                    text-decoration: underline;
                    background-color: #fff3cd;
                    padding: 2px 5px;
                    border-radius: 3px;
                }
                /* ::host - Estiliza el elemento host (mi-estilo-shadow) desde dentro de su Shadow DOM */
                /* Esto cambia el borde del propio <mi-estilo-shadow> */
                :host {
                    display: block; /* Para que el borde se vea bien */
                    border: 3px solid #ff007f; /* Rosa fuerte */
                    padding: 5px;
                    margin-bottom: 20px;
                    box-sizing: border-box; /* Incluir padding y border en el tamaño total */
                }
                /* ::host() con selector - Estiliza el host si cumple una condición */
                :host(.activo) {
                    background-color: #ffe0f0; /* Fondo más claro si tiene la clase activo */
                }
            </style>
            <div class="shadow-box">
                <p>Este es un párrafo dentro del Shadow DOM.</p>
                <slot></slot> <!-- Contenido del light DOM será proyectado aquí -->
                <button>Botón Interno</button>
            </div>
        `;

        const button = shadowRoot.querySelector('button');
        button.addEventListener('click', () => {
            alert('¡Clic en botón dentro del Shadow DOM estilizado!');
            // Podemos añadir/quitar una clase al host para demostrar :host()
            this.classList.toggle('activo');
            console.log("Clase 'activo' toggled en <mi-estilo-shadow>.");
        });
    }
}

customElements.define('mi-estilo-shadow', MiEstiloShadow);
console.log("6.6 Estilo Shadow DOM: 'mi-estilo-shadow' demuestra estilos internos y ::slotted(), ::host().");