// Lógica de la página. Para personalizar usa la carpeta data/ (no hace falta tocar este archivo).
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const crear = (tag, clase, texto) => {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
};
// Si falta una foto, se muestra un espacio reservado en vez de una imagen rota.
const RESERVA = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#fbe3ec"/><text x="200" y="260" text-anchor="middle" font-family="serif" font-size="30" fill="#9b5c74">Aquí va nuestra foto ♡</text></svg>');
function imagen(src, alt) {
  const i = new Image();
  i.alt = alt; i.loading = "lazy"; i.decoding = "async";
  i.onerror = () => { i.onerror = null; i.src = RESERVA; };
  i.src = src;
  return i;
}

/* ---------- Textos y flores decorativas ---------- */
$$("[data-t]").forEach(e => e.textContent = TEXTOS[e.dataset.t]);
$$("[data-flor]").forEach(e => e.innerHTML = flor(...e.dataset.flor.split(",")));

/* ---------- Pétalos y luces ---------- */
function petalo(caida = false) {
  if (quieto || $("#petalos").childElementCount > 40) return;
  const p = crear("i");
  const tam = 8 + Math.random() * 12;
  p.style.cssText = `left:${Math.random() * 100}%;width:${tam}px;height:${tam * 1.4}px;--x:${Math.random() * 160 - 80}px;animation-duration:${caida ? 4 + Math.random() * 3 : 10 + Math.random() * 8}s;background:${["#f5a9c3", "#fbd3e0", "#b9d9f2", "#fff3e4"][Math.random() * 4 | 0]}`;
  p.onanimationend = () => p.remove();
  $("#petalos").append(p);
}
for (let i = 0; i < 6; i++) petalo();
setInterval(() => { if (!document.hidden) petalo(); }, 1800);
for (let i = 0; i < 24; i++) {
  const l = crear("i");
  l.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s`;
  $(".luces").append(l);
}

/* ---------- Entrada ---------- */
$("#entrar").onclick = () => {
  $("#bienvenida").classList.add("sale");
  $("#sitio").hidden = false;
  setTimeout(() => {
    $("#bienvenida").remove();
    document.body.classList.remove("cerrado");
    scrollTo(0, 0);
    observar();
  }, quieto ? 0 : 900);
};

/* ---------- Carta que se escribe sola ---------- */
const cartaCaja = $("#carta-texto");
const parrafos = TEXTOS.carta.map(t => {
  const p = crear("p"), visto = crear("span"), resto = crear("span", "oculto", t);
  p.setAttribute("aria-label", t);
  p.append(visto, resto); cartaCaja.append(p);
  return { t, visto, resto };
});
let letras = 0, reloj;
const totalLetras = TEXTOS.carta.join("").length;
function pintar(n) {
  parrafos.forEach(({ t, visto, resto }) => {
    const k = Math.max(0, Math.min(n, t.length));
    visto.textContent = t.slice(0, k); resto.textContent = t.slice(k); n -= t.length;
  });
}
function escribir() {
  if (reloj) return;
  if (quieto) return pintar(totalLetras);
  reloj = setInterval(() => { pintar(++letras); if (letras >= totalLetras) clearInterval(reloj); }, 28);
}
cartaCaja.onclick = () => { letras = totalLetras; clearInterval(reloj); reloj = 1; pintar(totalLetras); };

/* ---------- Álbum y visor ---------- */
const visor = $("#visor");
let actual = 0;
function verFoto(i) {
  actual = (i + FOTOS.length) % FOTOS.length;
  const f = FOTOS[actual], img = $("img", visor);
  img.onerror = () => { img.onerror = null; img.src = RESERVA; };
  img.src = f.archivo; img.alt = f.titulo;
  $("p", visor).textContent = f.titulo + " · " + f.mensaje;
  if (!visor.open) visor.showModal();
}
FOTOS.forEach((f, i) => {
  const b = crear("button", "polaroid aparece");
  b.append(imagen(f.archivo, f.titulo), crear("strong", "", f.titulo), crear("span", "", f.mensaje));
  b.onclick = () => verFoto(i);
  $("#fotos").append(b);
});
$$("[data-paso]", visor).forEach(b => b.onclick = () => verFoto(actual + Number(b.dataset.paso)));
visor.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") verFoto(actual + 1);
  if (e.key === "ArrowLeft") verFoto(actual - 1);
});

/* ---------- Jardín ---------- */
const abiertas = new Set();
const mensaje = $("#mensaje");
const contar = () => $("#contador").textContent = abiertas.size === FLORES.length
  ? "Descubriste todas las flores 🌷 (y aún tengo más razones)"
  : `${abiertas.size} de ${FLORES.length} flores descubiertas`;
FLORES.forEach((f, i) => {
  const b = crear("button", "flor");
  b.setAttribute("aria-label", `Flor ${i + 1}: ${f.tipo}`);
  b.style.setProperty("--d", `${-(i * 0.7)}s`);
  b.innerHTML = planta(f.tipo, f.color);
  b.onclick = () => {
    abiertas.add(i); b.classList.add("vista"); contar();
    $(".icono", mensaje).innerHTML = flor(f.tipo, f.color);
    $("p", mensaje).textContent = f.mensaje;
    mensaje.showModal();
  };
  $("#cantero").append(b);
});
contar();
$$("dialog").forEach(d => {
  $(".cerrar", d).onclick = () => d.close();
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

/* ---------- Razones ---------- */
const adornos = ["lirio", "gerbera", "tulipan"];
RAZONES.forEach((r, i) => {
  const b = crear("button", "razon aparece");
  b.setAttribute("aria-pressed", "false");
  const dentro = crear("span", "dentro"), a = crear("span", "cara"), z = crear("span", "cara atras", r.mensaje);
  a.innerHTML = flor(adornos[i % 3], i % 2 ? "azul" : "rosa");
  a.append(crear("strong", "", r.titulo));
  z.setAttribute("aria-hidden", "true");
  dentro.append(a, z); b.append(dentro);
  b.onclick = () => {
    const v = b.classList.toggle("girada");
    b.setAttribute("aria-pressed", v); a.setAttribute("aria-hidden", v); z.setAttribute("aria-hidden", !v);
  };
  $("#tarjetas").append(b);
});

/* ---------- Línea de tiempo ---------- */
MOMENTOS.forEach(m => {
  const li = crear("li", "aparece");
  li.append(crear("time", "", m.fecha), crear("h3", "", m.titulo), crear("p", "", m.descripcion));
  if (m.foto) li.append(imagen(m.foto, m.titulo));
  $("#linea").append(li);
});

/* ---------- Audios y música ---------- */
const fondo = new Audio();
fondo.loop = true; fondo.preload = "none"; fondo.src = AUDIOS.musica;
let volumen = 0.4;
fondo.volume = volumen;
const voces = [];
let reanudarMusica = false;
const tiempo = s => isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, "0")}` : "--:--";

function reproductor(datos) {
  const caja = crear("article", "reproductor");
  const audio = new Audio();
  audio.preload = "metadata"; audio.src = datos.archivo;
  const boton = crear("button", "play", "▶");
  boton.setAttribute("aria-label", "Reproducir " + datos.titulo);
  const ondas = crear("div", "ondas");
  for (let i = 0; i < 24; i++) { const o = crear("i"); o.style.animationDelay = `${-Math.random()}s`; ondas.append(o); }
  const barra = crear("input");
  barra.type = "range"; barra.min = 0; barra.max = 1000; barra.value = 0;
  barra.setAttribute("aria-label", "Progreso de " + datos.titulo);
  const reloj = crear("span", "reloj", "0:00 / --:--");
  const aviso = crear("p", "aviso"); aviso.setAttribute("role", "status");
  const falta = () => { aviso.textContent = "Este audio todavía no está disponible 🌷"; caja.classList.remove("suena"); boton.textContent = "▶"; };
  const actualizar = () => {
    reloj.textContent = `${tiempo(audio.currentTime)} / ${tiempo(audio.duration)}`;
    barra.value = audio.duration ? audio.currentTime / audio.duration * 1000 : 0;
  };
  audio.onloadedmetadata = audio.ontimeupdate = actualizar;
  audio.onerror = falta;
  audio.onplay = () => {
    voces.forEach(v => v !== audio && v.pause());
    if (!fondo.paused) { reanudarMusica = true; fondo.pause(); }   // la música espera mientras suena tu voz
    caja.classList.add("suena"); boton.textContent = "❚❚"; boton.setAttribute("aria-label", "Pausar " + datos.titulo);
  };
  audio.onpause = audio.onended = () => {
    caja.classList.remove("suena"); boton.textContent = "▶"; boton.setAttribute("aria-label", "Reproducir " + datos.titulo);
    if (reanudarMusica && voces.every(v => v.paused || v.ended)) { reanudarMusica = false; fondo.play().catch(() => {}); }
  };
  boton.onclick = () => audio.paused ? audio.play().catch(falta) : audio.pause();
  barra.oninput = () => { if (audio.duration) audio.currentTime = barra.value / 1000 * audio.duration; };
  voces.push(audio);
  caja.append(crear("h3", "", "♡ " + datos.titulo), crear("p", "", datos.mensaje), boton, ondas, barra, reloj, aviso);
  return caja;
}
AUDIOS.voz.forEach(a => $("#audios").append(reproductor(a)));

const mb = $("#musica-boton");
const sinMusica = () => $("#musica-aviso").textContent = "Falta la canción";
mb.onclick = () => (reanudarMusica = false, fondo.paused) ? fondo.play().catch(sinMusica) : fondo.pause();
fondo.onerror = sinMusica;
const estado = () => {
  const on = !fondo.paused;
  $("#musica").classList.toggle("suena", on);
  mb.setAttribute("aria-pressed", on);
  mb.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
};
fondo.onplay = fondo.onpause = estado;
$("#volumen").oninput = e => { volumen = Number(e.target.value); fondo.volume = volumen; };

/* ---------- Sorpresa final ---------- */
TEXTOS.cartaFinal.forEach(t => $("#carta-final").append(crear("p", "", t)));
$("#sobre").onclick = () => {
  const s = $("#sobre");
  if (s.classList.contains("abierto")) return;
  s.classList.add("abierto"); s.setAttribute("aria-expanded", "true");
  const marco = crear("figure", "polaroid");
  marco.append(imagen(FOTO_FINAL, "Nosotros"));
  $("#foto-final").append(marco);
  $("#audio-sorpresa").append(reproductor(AUDIOS.sorpresa));   // solo suena si ella presiona ▶
  setTimeout(() => {
    $("#revelado").hidden = false;
    $("#revelado").scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
    for (let i = 0; i < 35; i++) setTimeout(() => petalo(true), i * 120);
  }, quieto ? 0 : 1100);
};

/* ---------- Aparición progresiva y avance ---------- */
const secciones = $$("main > section");
const vistas = new Set();
function observar() {
  const o = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible"); o.unobserve(e.target);
  }), { threshold: 0.12 });
  $$(".aparece, main > section > h2").forEach(e => { e.classList.add("aparece"); o.observe(e); });
  const s = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    vistas.add(e.target.id);
    $("#descubierto").textContent = `${vistas.size} de ${secciones.length} sorpresas`;
    $$("nav a").forEach(a => {
      const on = a.hash === "#" + e.target.id;
      a.classList.toggle("activa", on);
      if (on) $("nav").scrollTo({ left: a.offsetLeft - $("nav").clientWidth / 2 + a.clientWidth / 2 });
    });
    if (e.target.id === "carta") escribir();
  }), { rootMargin: "-45% 0px -50% 0px" });
  secciones.forEach(x => s.observe(x));
}
addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  $("#avance").style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
}, { passive: true });
