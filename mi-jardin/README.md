# Mi jardín favorito eres tú 🌷

Página estática en HTML, CSS y JavaScript. No necesita instalar nada ni compilar.

## Verla en tu computador
Descomprime la carpeta y haz doble clic en `index.html`.
Opcional, con servidor local (si tienes Python): `python -m http.server 8000` y abre http://localhost:8000

## Lista de archivos que debes poner
| Archivo | Qué es | Estado actual |
|---|---|---|
| public/images/foto-01.jpg | Primera foto | imagen provisional |
| public/images/foto-02.jpg | Momento favorito | imagen provisional |
| public/images/foto-03.jpg | Su sonrisa | imagen provisional |
| public/images/foto-04.jpg | Ustedes dos | imagen provisional |
| public/images/foto-portada.jpg | Foto especial y sorpresa final | imagen provisional |
| public/audio/mensaje-voz.mp3 | Tu grabación 1 | **falta** |
| public/audio/audio-especial.mp3 | Tu grabación 2 | **falta** |
| public/audio/mensaje-final.mp3 | Audio sorpresa | **falta** |
| public/audio/musica-fondo.mp3 | Música de fondo | melodía provisional (puedes cambiarla) |

También: escribe las fechas y recuerdos reales en `data/momentos.js` y revisa la firma en `data/textos.js`.

## Estructura
- `data/` textos, fotos, flores, recuerdos y audios (lo único que necesitas editar)
- `public/` fotos y audios
- `js/`, `css/`, `index.html` funcionamiento y diseño

Las flores son ilustraciones SVG dibujadas en `js/dibujos.js`, por eso no hay carpeta `flowers/`.

Guías: [PERSONALIZACION.md](PERSONALIZACION.md) y [GITHUB_PAGES.md](GITHUB_PAGES.md)
