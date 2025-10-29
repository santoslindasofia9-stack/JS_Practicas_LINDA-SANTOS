// TEMA: 5.1 Curva de Bézier — 20/05/2024
// Este bloque explora el concepto de las curvas de Bézier aplicadas a las funciones de temporización (easing functions).
// Una curva de Bézier cúbica se define por 4 puntos, pero en el contexto de animaciones,
// se usa para describir cómo progresa una animación de 0 a 1 a lo largo del tiempo.
// Una función de "easing" (como ease-in, ease-out, linear) puede ser representada por una curva de Bézier.
// Aquí simulamos el progreso de una animación usando una función cúbica simple para ilustrar el concepto.
// Aprendimos que las curvas de Bézier son esenciales para dar una sensación natural o específica al movimiento de una animación.

document.addEventListener('DOMContentLoaded', () => {
    const bezierOutput = document.getElementById('bezierOutput');
    let outputContent = 'Simulando progreso de animación con una función de Bézier cúbica (ej. "ease-out"):\n';

    // Función de easing cúbica simple, similar a 'ease-out'
    // t es el tiempo normalizado de 0 a 1
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    const duration = 2000; // Duración total de la "animación" en ms
    const startTime = Date.now();

    // Simular el progreso en el tiempo para demostrar la curva
    function simulateBezierProgress() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1); // Normalizar a 0-1

        const easedProgress = easeOutCubic(progress);

        // Actualizar la salida para mostrar el progreso
        outputContent += `Tiempo: ${progress.toFixed(2)}, Progreso Easing: ${easedProgress.toFixed(2)}\n`;
        bezierOutput.textContent = outputContent;

        if (progress < 1) {
            requestAnimationFrame(simulateBezierProgress); // Continuar la simulación
        } else {
            outputContent += '\nSimulación de curva de Bézier finalizada.';
            bezierOutput.textContent = outputContent;
        }
    }

    simulateBezierProgress();
});


// TEMA: 5.2 Animaciones CSS — 20/05/2024
// Este bloque demuestra las animaciones y transiciones puramente con CSS.
// Las animaciones CSS son declarativas, lo que significa que definimos el "qué" (qué propiedad cambiar, cómo) en CSS,
// y el navegador se encarga del "cómo" (interpolación, rendimiento).
// Utilizan las propiedades `transition` para cambios entre estados (ej. :hover) o `@keyframes` para animaciones más complejas y cíclicas.
// Aprendimos que las animaciones CSS son ideales para efectos simples y basados en estados, ofreciendo buen rendimiento.

// No hay código JavaScript directo para esta sección ya que la animación se maneja completamente con CSS.
// La caja con la clase 'css-box' tiene una transición definida en el archivo index.html dentro de la etiqueta <style>.
// Al pasar el ratón sobre ella, sus propiedades `transform` y `background-color` cambiarán suavemente.
// Esto es una demostración de cómo CSS puede manejar animaciones sin la necesidad de JavaScript para la interacción básica.


// TEMA: 5.3 Animaciones JavaScript — 20/05/2024
// Este bloque implementa una animación usando JavaScript.
// Las animaciones JS nos dan un control granular sobre cada cuadro de la animación.
// Son útiles para animaciones complejas, interacciones dinámicas o cuando necesitamos calcular valores
// de animación en función de la lógica del programa (no solo estados predefinidos).
// Aquí, animamos el movimiento de una caja de izquierda a derecha.
// Aprendimos que `requestAnimationFrame` es crucial para animaciones JS fluidas, ya que sincroniza los cambios
// con el ciclo de repintado del navegador, evitando "jank" y optimizando el rendimiento.

document.addEventListener('DOMContentLoaded', () => {
    const jsMovingBox = document.getElementById('jsMovingBox');
    const startButton = document.getElementById('startJsAnimation');
    let animationId = null; // Para guardar el ID de la animación y poder cancelarla si fuera necesario

    startButton.addEventListener('click', () => {
        if (animationId) {
            cancelAnimationFrame(animationId); // Detener cualquier animación previa
        }
        animateBox(jsMovingBox, 0, 300, 1500); // Animar de 0px a 300px en 1500ms
    });

    function animateBox(element, startPos, endPos, duration) {
        const startTime = performance.now(); // Marca de tiempo de inicio de la animación

        function frame(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1); // Progreso normalizado de 0 a 1

            // Podríamos usar una función de easing aquí si quisiéramos, por ejemplo:
            // const easedProgress = easeOutCubic(progress); // Usando la función del 5.1
            const easedProgress = progress; // Por ahora, movimiento lineal simple

            const currentPos = startPos + (endPos - startPos) * easedProgress;
            element.style.left = currentPos + 'px';

            if (progress < 1) {
                animationId = requestAnimationFrame(frame); // Solicitar el siguiente cuadro
            } else {
                element.style.left = endPos + 'px'; // Asegurarse de que termine en la posición final
                animationId = null; // La animación ha terminado
                console.log('Animación JavaScript finalizada.');
            }
        }

        animationId = requestAnimationFrame(frame); // Iniciar el ciclo de animación
    }

    // Opcional: Función de easing cúbica para usar en animaciones JS, tomada del 5.1
    // function easeOutCubic(t) {
    //     return 1 - Math.pow(1 - t, 3);
    // }
});