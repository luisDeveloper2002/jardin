# Guía de personalización

Edita los archivos con el Bloc de notas o VS Code. Cambia solo lo que está **entre comillas** y guarda.
Si la página queda en blanco o incompleta, casi siempre falta una coma o una comilla. Si tu texto lleva comillas, usa « » o comillas simples.

## Reemplazar fotografías
1. Convierte la foto a JPG (las de iPhone suelen ser HEIC).
2. Redúcela en https://squoosh.app a unos 1200 px de ancho (menos de 300 KB).
3. Nómbrala igual que la provisional (ej. `foto-01.jpg`, en minúsculas) y reemplázala en `public/images/`.

Las fotos verticales (4:5) se ven mejor; en el álbum se recortan un poco y al ampliarlas se ven completas.

## Agregar fotografías
Copia la imagen en `public/images/` y añade una línea en `data/fotos.js`:
`,{ archivo: "public/images/foto-05.jpg", titulo: "Título", mensaje: "Mensaje" }`

## Tus grabaciones
Graba con el celular, convierte a MP3 si sale en otro formato (m4a, ogg, opus) y guarda en `public/audio/` como
`mensaje-voz.mp3`, `audio-especial.mp3` y `mensaje-final.mp3`. Cambiar la extensión a mano no convierte el archivo.
Los títulos y mensajes de cada audio se editan en `data/audios.js`.

## Música de fondo
Reemplaza `public/audio/musica-fondo.mp3` por tu canción (ideal menos de 4 MB).
En iPhone el control deslizante de volumen no tiene efecto: se usan los botones del teléfono.

## Agregar más audios
En `data/audios.js`, dentro de `voz`, añade:
`,{ archivo: "public/audio/otro.mp3", titulo: "Título", mensaje: "Mensaje" }`
El reproductor y su botón se crean solos.

## Cartas, firma y textos finales
`data/textos.js`: `carta`, `cartaFinal`, `firma`, `pie` y todos los títulos.

## Mensajes de las flores y razones
`data/flores.js`. Tipos: lirio, gerbera, tulipan. Colores: rosa, azul, crema.

## Línea de tiempo
`data/momentos.js`: añade `,{ fecha: "...", titulo: "...", descripcion: "...", foto: "" }`

## Foto de la sorpresa final
Al final de `data/fotos.js`: `FOTO_FINAL`.

## Colores
Las primeras líneas de `css/styles.css`.
