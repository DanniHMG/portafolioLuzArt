# Un dibujo al día · portafolio

Página estilo japonés que muestra un dibujo por día. Subes la imagen a la carpeta `dibujos/` y GitHub se encarga del resto: le pone el número de día y la fecha, y publica la página.

## Puesta en marcha (solo una vez)

1. Crea un repositorio nuevo en GitHub (por ejemplo `portafolio`). Si usas el plan gratis, déjalo **público**.
2. Sube **todo el contenido** de esta carpeta, incluida la carpeta oculta `.github`.
   - Desde la web: *Add file → Upload files* y arrastra todo. Si tu sistema oculta `.github`, actívalo para ver archivos ocultos, o súbelo con Git o GitHub Desktop.
3. Ve a **Settings → Pages** y en *Source* elige **GitHub Actions**.
4. Ve a la pestaña **Actions**, abre *Publicar portafolio* y pulsa **Run workflow**.
5. En 1 o 2 minutos tu página estará en `https://TU-USUARIO.github.io/portafolio/`. El enlace también aparece en *Settings → Pages*.

## Subir el dibujo de cada día

1. Entra al repositorio y abre la carpeta `dibujos`.
2. Pulsa **Add file → Upload files** y elige la imagen. Desde el celular, abre github.com en el navegador.
3. Pulsa **Commit changes**.
4. Espera 1 o 2 minutos y recarga la página: aparece como el siguiente día.

Consejos:
- **El nombre del archivo será el título.** `gato-en-la-ventana.jpg` se mostrará como "Gato en la ventana". Los nombres automáticos (`IMG_1234.jpg`, `WhatsApp Image…`) se muestran como "Día N", sin título.
- Si subes varias imágenes juntas, se numeran en orden alfabético. Puedes empezar el nombre con números (`1-luna.jpg`, `2-flor.jpg`); el número no aparece en el título.
- Mejor imágenes de menos de 5 MB para que la página cargue rápido.

## Cambiar nombre, presentación e Instagram

Edita `perfil.json` (pulsa el lápiz ✏️ en GitHub):

```json
{
  "nombre": "Su nombre",
  "sobreMi": "Unas líneas sobre ella…",
  "instagram": "usuario_sin_arroba"
}
```

## Añadir una nota a un dibujo o corregir algo

Abre `dibujos.json`, busca el día y escribe en `"titulo"` o `"nota"`. También puedes cambiar `"fecha"` (formato `AAAA-MM-DD`). No cambies `"dia"` ni `"archivo"`.

## Borrar un dibujo

Borra la imagen de la carpeta `dibujos`. Desaparece de la página y los demás días conservan su número, así que queda un hueco en el muro.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página: diseño, animaciones y pétalos |
| `dibujos/` | Aquí van las imágenes |
| `dibujos.json` | La lista de dibujos (la actualiza GitHub sola) |
| `perfil.json` | Nombre, presentación e Instagram |
| `scripts/actualizar.mjs` | Numera los dibujos nuevos |
| `.github/workflows/publicar.yml` | Hace que GitHub numere y publique en cada cambio |

La zona horaria para las fechas es `America/Lima`. Se cambia en `publicar.yml` (`ZONA_HORARIA`).
