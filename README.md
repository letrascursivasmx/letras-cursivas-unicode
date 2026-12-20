# letras-cursivas-unicode

Pequeña librería en JavaScript (sin dependencias) que convierte texto normal en **letras cursivas, negritas, góticas** y otros estilos Unicode, como los que se copian y pegan en WhatsApp, Instagram o Facebook.

```js
const { convertir } = require('./letras.js');

convertir('Hola México', 'cursiva');        // ℋℴ𝓁𝒶 ℳℯ́𝓍𝒾𝒸ℴ
convertir('Hola México', 'cursivaNegrita'); // 𝓗𝓸𝓵𝓪 𝓜𝓮́𝔁𝓲𝓬𝓸
convertir('Hola México', 'gotica');         // ℌ𝔬𝔩𝔞 𝔐𝔢́𝔵𝔦𝔠𝔬
```

## Estilos disponibles

| Estilo | Ejemplo |
|---|---|
| `negrita` | 𝐋𝐞𝐭𝐫𝐚𝐬 |
| `cursiva` | ℒℯ𝓉𝓇𝒶𝓈 |
| `cursivaNegrita` | 𝓛𝓮𝓽𝓻𝓪𝓼 |
| `gotica` | 𝔏𝔢𝔱𝔯𝔞𝔰 |
| `goticaNegrita` | 𝕷𝖊𝖙𝖗𝖆𝖘 |
| `dobleTrazo` | 𝕃𝕖𝕥𝕣𝕒𝕤 |
| `sansNegrita` | 𝗟𝗲𝘁𝗿𝗮𝘀 |
| `monoespaciado` | 𝙻𝚎𝚝𝚛𝚊𝚜 |

## Cosas que conviene saber

- **No son fuentes.** Cada letra es un carácter distinto del bloque *Mathematical Alphanumeric Symbols* (U+1D400–U+1D7FF). Por eso se ven igual al copiarlas en cualquier app.
- **Huecos del bloque.** Algunas letras (por ejemplo ℬ, ℰ, ℋ en cursiva o ℭ, ℌ en gótica) ya existían en Unicode y no se repitieron; la librería las corrige con una tabla de excepciones.
- **Acentos y ñ.** No hay versiones "cursivas" de á, é, ñ. Se convierte la letra base y se añade el acento combinable, que en algunos celulares se ve desplazado.
- **Accesibilidad.** Los lectores de pantalla no leen estos caracteres como palabras. Úsalos en títulos o palabras sueltas, no en textos largos.

## Probarlo sin instalar nada

Si solo quieres escribir tu texto y copiarlo, el generador web hace lo mismo con más de 100 estilos: [letras-cursivas.mx](https://letras-cursivas.mx/).

## Licencia

MIT
