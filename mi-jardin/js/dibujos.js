// Ilustraciones originales de las flores (SVG). No necesitas editar este archivo.
const TONOS = { rosa: ["#fbd3e0", "#e88aab"], azul: ["#d9ecfa", "#8dbde3"], crema: ["#fffaf0", "#f0c9a8"] };

function flor(tipo, color) {
  const [a, b] = TONOS[color] || TONOS.rosa;
  const giro = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n} 50 50)">${f(i)}</g>`).join("");
  let cabeza;
  if (tipo === "gerbera") {
    cabeza = giro(18, () => `<ellipse cx="50" cy="24" rx="5" ry="23" fill="${b}"/>`) +
      `<g transform="rotate(10 50 50)">${giro(18, () => `<ellipse cx="50" cy="33" rx="4" ry="15" fill="${a}"/>`)}</g>` +
      `<circle cx="50" cy="50" r="11" fill="#d99a4e"/><circle cx="50" cy="50" r="6" fill="#8a5a3b"/>`;
  } else if (tipo === "lirio") {
    cabeza = giro(6, i => `<path d="M50 52C32 40 36 16 50 1C64 16 68 40 50 52Z" fill="${i % 2 ? a : b}" opacity=".95"/><path d="M50 48V14" stroke="#fff" stroke-width="1.5" opacity=".8"/><circle cx="46" cy="30" r="1.3" fill="#b4537a"/><circle cx="54" cy="35" r="1.1" fill="#b4537a"/>`) +
      giro(5, () => `<path d="M50 50Q55 38 52 29" stroke="#9bab84" stroke-width="1.6" fill="none"/><ellipse cx="52" cy="28" rx="2" ry="3.6" fill="#c98a3c"/>`);
  } else {
    cabeza = `<path d="M50 90C20 88 16 50 22 18Q36 28 40 40Q42 16 50 8Q58 16 60 40Q64 28 78 18C84 50 80 88 50 90Z" fill="${b}"/>
      <path d="M50 90C30 82 30 46 50 24C70 46 70 82 50 90Z" fill="${a}"/>`;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${cabeza}</svg>`;
}

function planta(tipo, color) {
  return `<svg class="planta" viewBox="0 0 100 190" aria-hidden="true">
    <path d="M50 185Q44 130 50 70" stroke="#8fa382" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M48 160C20 150 14 122 16 104C36 114 50 134 48 160Z" fill="#a9bd9c"/>
    <path d="M49 140C72 134 84 112 84 96C64 100 50 118 49 140Z" fill="#bccdb0"/>
    <svg x="5" y="${tipo === "tulipan" ? 6 : 14}" width="90" height="90">${flor(tipo, color)}</svg></svg>`;
}
