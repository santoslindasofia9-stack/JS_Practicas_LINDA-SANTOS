// main.js - Prácticas del Curso JavaScript.info - Expresiones Regulares
// Fecha: 2023-10-27 (ejemplo)

// Función auxiliar para mostrar resultados en el HTML
function displayOutput(elementId, content, isConsole = false) {
    const outputDiv = document.getElementById(elementId);
    if (outputDiv) {
        if (isConsole) {
            // Para simular la salida de consola, se le añade una clase diferente
            outputDiv.innerHTML = `<pre class="console-output">${content}</pre>`;
        } else {
            outputDiv.innerHTML = `<pre>${content}</pre>`;
        }
    } else {
        console.error(`Elemento con ID "${elementId}" no encontrado.`);
    }
}

// ===================================================================
// TEMA: 7.1 Patrones y banderas (flags) — 2023-10-27
// Este bloque demuestra cómo definir una expresión regular literal
// y cómo usar banderas como 'i' (case-insensitive) y 'g' (global).
// La bandera 'i' hace que la búsqueda ignore mayúsculas y minúsculas.
// La bandera 'g' (global) buscaría todas las coincidencias, aunque para 'test'
// solo importa si hay al menos una.
// ===================================================================
{
    const regex1 = /patron/i; // Patrón literal 'patron', ignorando mayúsculas/minúsculas
    const str1 = "Este es un PATRON de prueba.";

    // .test() devuelve true si encuentra al menos una coincidencia
    const result1 = regex1.test(str1);

    console.log("7.1 Patrones y banderas:", result1); // Debería ser true
    displayOutput('output-7-1', `Resultado de test para "/patron/i" en "${str1}": ${result1}`);
}

// ===================================================================
// TEMA: 7.2 Clases de caracteres — 2023-10-27
// Se explora el uso de clases de caracteres abreviadas:
// \d: cualquier dígito (0-9)
// \s: cualquier espacio en blanco (espacio, tab, salto de línea)
// \w: cualquier carácter alfanumérico (letras, números, guion bajo)
// También existen sus negaciones: \D, \S, \W.
// ===================================================================
{
    const regex2 = /\d\s\w/; // Coincide con un dígito, seguido de un espacio, seguido de un carácter alfanumérico
    const str2 = "El número 1 es importante.";

    const result2 = regex2.test(str2); // Debería encontrar "1 e"

    console.log("7.2 Clases de caracteres:", result2); // Debería ser true
    displayOutput('output-7-2', `Resultado de test para "/\\d\\s\\w/" en "${str2}": ${result2}`);
}

// ===================================================================
// TEMA: 7.3 Unicode: bandera "u" y clase \p{...} — 2023-10-27
// La bandera 'u' habilita el soporte completo de Unicode, permitiendo
// trabajar con caracteres de 4 bytes (como emojis) y con propiedades Unicode.
// \p{...} permite buscar caracteres basados en sus propiedades Unicode,
// por ejemplo, Script (idioma) o General_Category (tipo de carácter).
// ===================================================================
{
    const regex3 = /\p{Script=Cyrillic}/u; // Coincide con cualquier carácter del script cirílico
    const str3 = "Hola мир"; // 'мир' significa 'mundo' en cirílico

    const result3 = regex3.test(str3); // Debería ser true porque "мир" contiene caracteres cirílicos

    console.log("7.3 Unicode:", result3);
    displayOutput('output-7-3', `Resultado de test para "/\\p{Script=Cyrillic}/u" en "${str3}": ${result3}`);
}

// ===================================================================
// TEMA: 7.4 Anclas: inicio ^ y final $ de cadena — 2023-10-27
// ^ (circunflejo) ancla el patrón al inicio de la cadena.
// $ (signo de dólar) ancla el patrón al final de la cadena.
// Si se usan juntos, la cadena entera debe coincidir exactamente con el patrón.
// ===================================================================
{
    const regex4 = /^Hola$/; // Coincide solo si la cadena es "Hola" exactamente
    const str4a = "Hola";
    const str4b = "Hola mundo";
    const str4c = "Mundo Hola";

    const result4a = regex4.test(str4a); // true
    const result4b = regex4.test(str4b); // false
    const result4c = regex4.test(str4c); // false

    console.log("7.4 Anclas (^$):", result4a, result4b, result4c);
    displayOutput('output-7-4',
        `Cadena "${str4a}": ¿contiene "Hola" exactamente? ${result4a}\n` +
        `Cadena "${str4b}": ¿contiene "Hola" exactamente? ${result4b}\n` +
        `Cadena "${str4c}": ¿contiene "Hola" exactamente? ${result4c}`
    );
}

// ===================================================================
// TEMA: 7.5 Modo multilínea de anclas ^ $, bandera "m" — 2023-10-27
// La bandera 'm' (multilínea) cambia el comportamiento de ^ y $.
// Sin 'm', ^ y $ solo coinciden con el inicio/fin de la cadena completa.
// Con 'm', ^ y $ también coinciden con el inicio/fin de cada línea dentro de la cadena
// (después de un salto de línea \n).
// ===================================================================
{
    const regex5 = /^\d/m; // Busca un dígito al principio de cualquier línea
    const str5 = "Primera línea\n2da línea\nTercera";

    // .match() devuelve un array de todas las coincidencias
    const result5 = str5.match(regex5); // Debería encontrar "2"

    console.log("7.5 Modo multilínea:", result5);
    displayOutput('output-7-5', `Coincidencia de "/^\\d/m" en "${str5}": ${result5 ? result5[0] : 'No encontrado'}`);
}

// ===================================================================
// TEMA: 7.6 Límite de palabra: \b — 2023-10-27
// \b (límite de palabra) es una aserción de posición que coincide con la
// posición donde un carácter \w no es seguido por un \w, o un \w no es
// precedido por un \w. Es decir, el inicio o fin de una palabra.
// ===================================================================
{
    const regex6 = /\bcat\b/i; // Coincide con la palabra "cat" exactamente, sin ser parte de otra palabra
    const str6a = "El gato es un cat.";
    const str6b = "La palabra catástrofe contiene cat.";

    const result6a = regex6.test(str6a); // true (encuentra "cat")
    const result6b = regex6.test(str6b); // false (no encuentra "cat" como palabra completa)

    console.log("7.6 Límite de palabra:", result6a, result6b);
    displayOutput('output-7-6',
        `Cadena "${str6a}": ¿contiene "cat" como palabra completa? ${result6a}\n` +
        `Cadena "${str6b}": ¿contiene "cat" como palabra completa? ${result6b}`
    );
}

// ===================================================================
// TEMA: 7.7 Escapando, caracteres especiales — 2023-10-27
// Los caracteres especiales en expresiones regulares (como . + * ? ^ $ { } ( ) | [ ] \)
// tienen un significado especial. Para hacerlos coincidir literalmente,
// deben ser escapados con una barra invertida (\).
// ===================================================================
{
    const regex7 = /2\+2=4\?/; // Coincide con la cadena "2+2=4?" literalmente
    const str7 = "La ecuación es 2+2=4?.";

    const result7 = regex7.test(str7); // true

    console.log("7.7 Escapando:", result7);
    displayOutput('output-7-7', `Resultado de test para "/2\\+2=4\\?/" en "${str7}": ${result7}`);
}

// ===================================================================
// TEMA: 7.8 Conjuntos y rangos [...] — 2023-10-27
// Los corchetes [] definen un conjunto de caracteres. Coincidirá con
// cualquier carácter que esté dentro del conjunto.
// Se pueden especificar rangos (ej. [a-z] para letras minúsculas).
// También se pueden negar conjuntos usando ^ al inicio (ej. [^0-9] para no dígitos).
// ===================================================================
{
    const regex8 = /[aeiouAEIOU]/g; // Busca todas las vocales (mayúsculas o minúsculas)
    const str8 = "Hola Mundo";

    const result8 = str8.match(regex8); // ["o", "a", "U", "o"]

    console.log("7.8 Conjuntos y rangos:", result8);
    displayOutput('output-7-8', `Vocales encontradas en "${str8}": [${result8.join(', ')}]`);
}

// ===================================================================
// TEMA: 7.9 Cuantificadores +, *, ? y {n} — 2023-10-27
// Estos caracteres especifican cuántas veces un elemento (carácter, grupo)
// precedente debe aparecer:
// +: una o más veces (ej. 'a+' en "aaab" coincide con "aaa")
// *: cero o más veces (ej. 'a*' en "b" coincide con "")
// ?: cero o una vez (opcional) (ej. 'colou?r' coincide con "color" y "colour")
// {n}: exactamente n veces (ej. 'a{3}' en "aaab" coincide con "aaa")
// {n,}: n o más veces
// {n,m}: entre n y m veces (inclusive)
// ===================================================================
{
    const regex9_plus = /a+/g; // Una o más 'a'
    const str9 = "baaab";
    const result9_plus = str9.match(regex9_plus); // ["aaa"]

    const regex9_star = /x*/g; // Cero o más 'x'
    const str9_star = "abxc";
    const result9_star = str9_star.match(regex9_star); // ["", "", "x", "", ""] - cada posición posible.

    const regex9_question = /colou?r/g; // La 'u' es opcional
    const str9_question = "Este color es colour.";
    const result9_question = str9_question.match(regex9_question); // ["color", "colour"]

    const regex9_exact = /\d{3}/g; // Exactamente 3 dígitos
    const str9_exact = "Mi número es 12345 y el otro 678.";
    const result9_exact = str9_exact.match(regex9_exact); // ["123", "678"]

    console.log("7.9 Cuantificadores: +", result9_plus, "*", result9_star, "?", result9_question, "{n}", result9_exact);
    displayOutput('output-7-9',
        `"/a+/" en "${str9}": [${result9_plus}]\n` +
        `"/x*/" en "${str9_star}": [${result9_star.map(r => `"${r}"`).join(', ')}]\n` +
        `"/colou?r/" en "${str9_question}": [${result9_question.join(', ')}]\n` +
        `"/\\d{3}/" en "${str9_exact}": [${result9_exact.join(', ')}]`
    );
}

// ===================================================================
// TEMA: 7.10 Cuantificadores codiciosos y perezosos — 2023-10-27
// Por defecto, los cuantificadores (+, *, ?, {n,m}) son "codiciosos" (greedy).
// Intentan coincidir con la mayor cantidad de texto posible.
// Para hacerlos "perezosos" (lazy), se les añade un signo de interrogación '?'.
// Un cuantificador perezoso intenta coincidir con la menor cantidad de texto posible.
// ===================================================================
{
    const str10 = "<code>hola</code> <code>mundo</code>";

    // Codicioso: coincide con todo desde el primer <code> hasta el último </code>
    const greedyRegex = /<code>.*<\/code>/;
    const greedyMatch = str10.match(greedyRegex);

    // Perezoso: coincide con el primer <code>...</code> y luego el segundo <code>...</code>
    // Necesita la bandera 'g' para encontrar todas las coincidencias perezosas.
    const lazyRegex = /<code>.*?<\/code>/g;
    const lazyMatch = str10.match(lazyRegex);

    console.log("7.10 Codicioso:", greedyMatch); // ["<code>hola</code> <code>mundo</code>"]
    console.log("7.10 Perezoso:", lazyMatch);   // ["<code>hola</code>", "<code>mundo</code>"]
    displayOutput('output-7-10',
        `Cadena: "${str10}"\n\n` +
        `Regex codicioso (/&lt;code&gt;.*&lt;\\/code&gt;/):\n` +
        `Match: ${greedyMatch ? greedyMatch[0] : 'No encontrado'}\n\n` +
        `Regex perezoso (/&lt;code&gt;.*?&lt;\\/code&gt;/g):\n` +
        `Matches: ${lazyMatch ? lazyMatch.map(m => `"${m}"`).join(', ') : 'No encontrado'}`
    );
}

// ===================================================================
// TEMA: 7.11 Grupos de captura — 2023-10-27
// Los paréntesis () crean un "grupo de captura". Esto permite:
// 1. Agrupar partes de una expresión regular para aplicar cuantificadores a un bloque.
// 2. Extraer el texto que coincidió con ese grupo.
// Los resultados de los grupos de captura se almacenan en el array devuelto por .match()
// o .exec(), después de la coincidencia completa.
// ===================================================================
{
    // Captura día, mes, año de una fecha en formato DD-MM-YYYY
    const regex11 = /(\d{2})-(\d{2})-(\d{4})/;
    const str11 = "Fecha: 25-12-2023";

    const match11 = str11.match(regex11);

    let outputContent = `Cadena: "${str11}"\n`;
    if (match11) {
        // match11[0] es la coincidencia completa ("25-12-2023")
        // match11[1] es el primer grupo de captura ("25")
        // match11[2] es el segundo grupo de captura ("12")
        // match11[3] es el tercer grupo de captura ("2023")
        outputContent += `Coincidencia completa: ${match11[0]}\n`;
        outputContent += `Día: ${match11[1]}\n`;
        outputContent += `Mes: ${match11[2]}\n`;
        outputContent += `Año: ${match11[3]}\n`;
    } else {
        outputContent += "No se encontró coincidencia.";
    }

    console.log("7.11 Grupos de captura:", match11);
    displayOutput('output-7-11', outputContent);

    // Ejemplo con grupos de captura con nombre (requiere Node.js 10+ o navegadores modernos)
    // const regexNamed = /(?<day>\d{2})-(?<month>\d{2})-(?<year>\d{4})/;
    // const matchNamed = str11.match(regexNamed);
    // if (matchNamed) {
    //     console.log("Día (nombre):", matchNamed.groups.day);
    // }
}

// ===================================================================
// TEMA: 7.12 Referencias inversas en patrones: \N y \k<nombre> — 2023-10-27
// Las referencias inversas (\1, \2, etc.) se utilizan en el patrón para
// referirse al texto que ya fue capturado por un grupo anterior.
// \1 se refiere al contenido del primer grupo de captura, \2 al segundo, etc.
// En ES2018+, también se pueden usar referencias inversas con nombre: \k<nombre>.
// ===================================================================
{
    // Coincide con texto encerrado entre el mismo tipo de comilla
    const regex12 = /(["'])(.*?)\1/; // \1 se refiere a lo que capturó el primer grupo (la comilla)
    const str12a = 'Texto entre "comillas" dobles.';
    const str12b = "Texto entre 'comillas' simples.";
    const str12c = "Error: 'comilla\" mixta.";

    const match12a = str12a.match(regex12);
    const match12b = str12b.match(regex12);
    const match12c = str12c.match(regex12); // No debería coincidir

    let outputContent = `Cadena "${str12a}": ${match12a ? `"${match12a[2]}"` : 'No encontrado'}\n`;
    outputContent += `Cadena "${str12b}": ${match12b ? `"${match12b[2]}"` : 'No encontrado'}\n`;
    outputContent += `Cadena "${str12c}": ${match12c ? `"${match12c[2]}"` : 'No encontrado'}`;

    console.log("7.12 Referencias inversas (match12a):", match12a);
    console.log("7.12 Referencias inversas (match12b):", match12b);
    displayOutput('output-7-12', outputContent);
}

// ===================================================================
// TEMA: 7.13 Alternancia (O) | — 2023-10-27
// El operador | (barra vertical) actúa como un "OR" lógico.
// Coincide si cualquiera de los patrones a su izquierda o derecha coincide.
// Se pueden agrupar con paréntesis para aplicar la alternancia a un subpatrón.
// ===================================================================
{
    const regex13 = /perro|gato|pájaro/g; // Coincide con "perro" O "gato" O "pájaro"
    const str13 = "Mi perro y mi gato juegan con el pájaro.";

    const result13 = str13.match(regex13); // ["perro", "gato", "pájaro"]

    console.log("7.13 Alternancia (|):", result13);
    displayOutput('output-7-13', `Coincidencias de "/perro|gato|pájaro/" en "${str13}": [${result13.join(', ')}]`);
}

// ===================================================================
// TEMA: 7.14 Lookahead y lookbehind (revisar delante/detrás) — 2023-10-27
// Estas son aserciones de lookahead (mirar hacia adelante) y lookbehind (mirar hacia atrás).
// No consumen caracteres, solo verifican si el patrón que le sigue/precede existe.
// Lookahead:
//   (?=pattern) - positivo: coincide si `pattern` le sigue.
//   (?!pattern) - negativo: coincide si `pattern` NO le sigue.
// Lookbehind (ES2018+):
//   (?<=pattern) - positivo: coincide si `pattern` le precede.
//   (?<!pattern) - negativo: coincide si `pattern` NO le precede.
// ===================================================================
{
    // Lookahead positivo: Números seguidos de "€", pero sin incluir "€" en la coincidencia
    const regex14 = /\d+(?=€)/g;
    const str14 = "El precio es 100€ o 50$.";
    const result14 = str14.match(regex14); // ["100"]

    // Lookbehind positivo (ejemplo con ES2018+): Palabras que empiezan después de un "Sr. "
    const regex14b = /(?<=Sr\. )\w+/g;
    const str14b = "Hola Sr. Juan y Sra. Ana.";
    const result14b = str14b.match(regex14b); // ["Juan"]

    let outputContent = `Regex lookahead (/\\d+(?=€)/) en "${str14}": [${result14}]\n`;
    outputContent += `Regex lookbehind (/(?<=Sr\\. )\\w+/g) en "${str14b}": [${result14b}]`;

    console.log("7.14 Lookahead:", result14);
    console.log("7.14 Lookbehind:", result14b);
    displayOutput('output-7-14', outputContent);
}

// ===================================================================
// TEMA: 7.15 Backtracking catastrófico — 2023-10-27
// Este tema advierte sobre patrones que pueden causar un rendimiento
// extremadamente lento (exponencial) debido a un "backtracking" excesivo
// por parte del motor de expresiones regulares.
// Ocurre con cuantificadores anidados o adyacentes que pueden coincidir
// con el mismo texto de muchas maneras, como (a+)+, (.*a){10}, o (a|a)+.
// Para evitarlo, se deben diseñar patrones más específicos y evitar la ambigüedad.
// ===================================================================
{
    // No se proporciona un ejemplo ejecutable directo aquí para el backtracking catastrófico,
    // ya que su propósito es evitar que se ejecuten patrones ineficientes.
    // Un ejemplo de patrón problemático sería: /(a+)+b/ en una cadena "aaaaaaaaaaaaaaaaaaaaaaaaaab"
    // o /(.*)+b/ en la misma cadena.
    let outputContent = `<strong>Explicación:</strong> El backtracking catastrófico ocurre cuando un motor de expresiones regulares, al no encontrar una coincidencia para una parte del patrón, "retrocede" (backtrack) y prueba todas las combinaciones posibles de los cuantificadores anteriores.\n`;
    outputContent += `Esto puede ser exponencialmente lento con patrones ambiguos como <code>(a+)+b</code> aplicado a una cadena larga de 'a's. El motor intenta todas las formas de repartir las 'a's entre los dos <code>a+</code> antes de darse cuenta de que la 'b' final no está.\n`;
    outputContent += `Para evitarlo, se recomienda usar patrones más específicos (ej. <code>[^a]+b</code> en lugar de <code>.*b</code> si sabes que 'a' no estará en medio) o cuantificadores posesivos en otros lenguajes (no en JS nativo).`;

    console.log("7.15 Backtracking catastrófico: (Ver explicación en HTML)");
    displayOutput('output-7-15', outputContent);
}

// ===================================================================
// TEMA: 7.16 Indicador adhesivo "y", buscando en una posición. — 2023-10-27
// La bandera 'y' (sticky) es un indicador de búsqueda "adhesivo".
// Obliga a que la expresión regular coincida exactamente en la posición
// indicada por la propiedad `lastIndex` del objeto RegExp.
// Si no hay coincidencia en `lastIndex`, no busca en otra parte y falla.
// Útil para analizar cadenas de forma secuencial y estricta.
// ===================================================================
{
    const regex16 = /\w+/y; // Coincide con una palabra, pero solo en lastIndex
    const str16 = "Hola Mundo. JS es genial.";

    let outputContent = `Cadena: "${str16}"\n\n`;

    // 1. Primera búsqueda: Desde el inicio (lastIndex = 0 por defecto)
    let match16_1 = regex16.exec(str16); // Coincide con "Hola"
    outputContent += `regex.lastIndex = 0; Match: ${match16_1 ? match16_1[0] : 'No encontrado'}. Nuevo lastIndex: ${regex16.lastIndex}\n`; // lastIndex ahora es 4

    // 2. Segunda búsqueda: Continúa desde el final de la coincidencia anterior (posición 4)
    // No encuentra nada en la posición 4 (espacio), así que falla.
    // La bandera 'y' no permite buscar en la siguiente palabra.
    let match16_2 = regex16.exec(str16); // No hay coincidencia
    outputContent += `regex.lastIndex = 4 (espacio); Match: ${match16_2 ? match16_2[0] : 'No encontrado'}. Nuevo lastIndex: ${regex16.lastIndex}\n`; // lastIndex se resetea a 0

    // Para buscar "Mundo", necesitamos ajustar lastIndex manualmente o usar otro regex
    regex16.lastIndex = 5; // Ajustar lastIndex para que empiece en 'M'
    let match16_3 = regex16.exec(str16); // Coincide con "Mundo"
    outputContent += `regex.lastIndex = 5 (M); Match: ${match16_3 ? match16_3[0] : 'No encontrado'}. Nuevo lastIndex: ${regex16.lastIndex}\n`; // lastIndex ahora es 10

    console.log("7.16 Indicador adhesivo (y):", match16_1, match16_2, match16_3);
    displayOutput('output-7-16', outputContent);

    // Resetear lastIndex para futuras operaciones si la misma regex se reutiliza
    regex16.lastIndex = 0;
}

// ===================================================================
// TEMA: 7.17 Métodos de RegExp y String — 2023-10-27
// JavaScript proporciona varios métodos en objetos RegExp y String
// para trabajar con expresiones regulares.
// Métodos de RegExp:
//   .test(str): Booleano, si hay al menos una coincidencia.
//   .exec(str): Array de la coincidencia (con grupos de captura) o null.
// Métodos de String:
//   .match(regex): Array de todas las coinc. (con 'g') o primera (sin 'g').
//   .matchAll(regex): Iterador de todas las coincidencias (con 'g').
//   .split(regex): Divide la cadena en un array de subcadenas.
//   .search(regex): Índice de la primera coincidencia o -1.
//   .replace(regex, replacement): Reemplaza coincidencias.
// ===================================================================
{
    const text = "JavaScript es genial, JavaScript es divertido. JavaScript.";
    const re = /JavaScript/g; // La bandera 'g' es importante para muchos de estos métodos

    let outputContent = `Texto original: "${text}"\n\n`;

    // 1. RegExp.prototype.test()
    // Nota: .test() con la bandera 'g' avanza lastIndex, hay que resetearlo
    const testResult = re.test(text);
    outputContent += `1. test(re): ${testResult}\n`;
    re.lastIndex = 0; // Resetear lastIndex

    // 2. RegExp.prototype.exec()
    // Devuelve una coincidencia y avanza lastIndex. Se usa en bucle para todas.
    let execMatches = [];
    let currentMatch;
    while ((currentMatch = re.exec(text)) !== null) {
        execMatches.push(currentMatch[0]);
    }
    outputContent += `2. exec(re) (todas): [${execMatches.join(', ')}]\n`;
    re.lastIndex = 0; // Resetear lastIndex

    // 3. String.prototype.match()
    const matchResult = text.match(re); // Devuelve todas las coincidencias si 'g' está presente
    outputContent += `3. match(re): [${matchResult.join(', ')}]\n`;

    // 4. String.prototype.matchAll() (ES2020+)
    // Devuelve un iterador de todos los objetos de coincidencia
    if (typeof text.matchAll === 'function') {
        const matchAllIterator = text.matchAll(re);
        const matchAllResults = Array.from(matchAllIterator).map(m => m[0]);
        outputContent += `4. matchAll(re): [${matchAllResults.join(', ')}]\n`;
        re.lastIndex = 0;
    } else {
        outputContent += `4. matchAll(re): Método no soportado en este entorno.\n`;
    }

    // 5. String.prototype.split()
    const splitResult = text.split(re); // Divide por el patrón
    outputContent += `5. split(re): [${splitResult.map(s => `"${s}"`).join(', ')}]\n`;
    re.lastIndex = 0;

    // 6. String.prototype.search()
    const searchResult = text.search(re); // Índice de la primera coincidencia
    outputContent += `6. search(re): ${searchResult} (índice de la primera 'JavaScript')\n`;
    re.lastIndex = 0;

    // 7. String.prototype.replace()
    const replaceResult = text.replace(re, "JS"); // Reemplaza todas las coincidencias con 'g'
    outputContent += `7. replace(re, "JS"): "${replaceResult}"\n`;
    re.lastIndex = 0;

    console.log("7.17 Métodos de RegExp y String: (Ver HTML para detalles)");
    displayOutput('output-7-17', outputContent);
}