/**
 * letras-cursivas-unicode
 * Convierte texto normal en estilos Unicode (cursiva, negrita, gótica...).
 * Sin dependencias. Funciona en el navegador y en Node.js.
 */

// Letras que Unicode ya tenía antes del bloque matemático y por eso
// no están en su posición "esperada" (huecos del bloque U+1D400).
const EXCEPCIONES = {
  cursiva: { B: '\u212C', E: '\u2130', F: '\u2131', H: '\u210B', I: '\u2110', L: '\u2112', M: '\u2133', R: '\u211B', e: '\u212F', g: '\u210A', o: '\u2134' },
  gotica: { C: '\u212D', H: '\u210C', I: '\u2111', R: '\u211C', Z: '\u2128' },
  dobleTrazo: { C: '\u2102', H: '\u210D', N: '\u2115', P: '\u2119', Q: '\u211A', R: '\u211D', Z: '\u2124' },
};

// Primer código de la "A" mayúscula de cada estilo (la "a" minúscula está 26 posiciones después).
const ESTILOS = {
  negrita: 0x1D400,
  cursiva: 0x1D49C,          // script
  cursivaNegrita: 0x1D4D0,   // bold script
  gotica: 0x1D504,           // fraktur
  goticaNegrita: 0x1D56C,    // bold fraktur
  dobleTrazo: 0x1D538,       // double-struck
  sansNegrita: 0x1D5D4,
  monoespaciado: 0x1D670,
};

const DIGITOS = { negrita: 0x1D7CE, dobleTrazo: 0x1D7D8, sansNegrita: 0x1D7EC, monoespaciado: 0x1D7F6 };

function convertirLetra(ch, estilo) {
  const base = ESTILOS[estilo];
  const exc = EXCEPCIONES[estilo] || {};
  if (exc[ch]) return exc[ch];
  if (ch >= 'A' && ch <= 'Z') return String.fromCodePoint(base + ch.charCodeAt(0) - 65);
  if (ch >= 'a' && ch <= 'z') return String.fromCodePoint(base + 26 + ch.charCodeAt(0) - 97);
  if (ch >= '0' && ch <= '9' && DIGITOS[estilo]) return String.fromCodePoint(DIGITOS[estilo] + ch.charCodeAt(0) - 48);
  return null;
}

/**
 * Convierte un texto al estilo indicado.
 * Las letras con acento y la ñ no existen en estos bloques de Unicode:
 * se convierte la letra base y se añade el acento combinable (U+0301, U+0303...).
 */
function convertir(texto, estilo = 'cursiva') {
  if (!ESTILOS[estilo]) throw new Error(`Estilo desconocido: ${estilo}`);
  let salida = '';
  for (const ch of texto.normalize('NFD')) {
    const c = convertirLetra(ch, estilo);
    salida += c === null ? ch : c;
  }
  return salida;
}

const estilos = Object.keys(ESTILOS);

if (typeof module !== 'undefined') module.exports = { convertir, estilos };
