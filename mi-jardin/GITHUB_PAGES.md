# Publicar en GitHub Pages (sin experiencia)

**Antes de empezar:** con una cuenta gratuita el repositorio debe ser público. Cualquiera que encuentre el repositorio o el enlace podrá ver las fotos y oír los audios. Sube solo lo que ambos estarían cómodos compartiendo y no incluyas datos privados.

## Publicar
1. Crea una cuenta en https://github.com (tu usuario aparecerá en el enlace).
2. Botón **+** → **New repository**. Nombre: `jardin`. Marca **Public** → **Create repository**.
3. Pulsa **uploading an existing file**.
4. Abre la carpeta `mi-jardin`, selecciona **todo su contenido** (no la carpeta) y arrástralo. `index.html` debe quedar en la raíz.
5. **Commit changes**.
6. **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: `main`, carpeta `/ (root)` → **Save**.
7. Espera unos minutos y recarga esa pantalla: aparecerá el enlace, del tipo `https://TU-USUARIO.github.io/jardin/`.
8. Ábrelo en tu celular y prueba fotos y audios antes de enviarlo.

## Actualizar
Entra a la carpeta correspondiente en GitHub (por ejemplo `public/images`) → **Add file** → **Upload files** → sube el archivo con el mismo nombre → **Commit changes**. Para textos, abre el archivo en `data/`, pulsa el lápiz, edita y guarda. Los cambios tardan unos minutos; si no los ves, recarga sin caché.

## Si algo falla
- Error 404: revisa que `index.html` esté en la raíz y espera un poco.
- No sale una foto o audio: el nombre debe coincidir exactamente, incluidas mayúsculas y extensión.

Las rutas del proyecto son relativas, así que funciona con cualquier nombre de repositorio. No usa Vite, no hay `base` que configurar.
