# CV (versión ATS)

- `cv.html`: archivo fuente. Una columna, sin tablas, sin íconos ni barras de nivel, títulos estándar y fechas con formato "Mmm AAAA – Mmm AAAA".
- `build-cv.cjs`: genera `public/cv/CV_Kristopher_Astudillo.pdf`, el que descarga el botón "Descargar CV" del sitio.

Para regenerarlo después de editar `cv.html`:

```bash
npx -y -p playwright node cv/build-cv.cjs
```

Usa el Chromium de Playwright y, si no está descargado, Chrome o Edge del sistema.
Después escribe los metadatos del PDF (título, autor, asunto, palabras clave e idioma)
con `pdf-lib`, que viene en las devDependencies del proyecto.

## Checklist ATS

- Texto extraíble en una sola columna, fuente Arial, sin tablas, imágenes ni íconos.
- Títulos de sección estándar y separador `Cargo | Empresa`.
- Contacto en el cuerpo del documento; correo, teléfono y URLs como enlaces reales.
- Ningún título de sección queda solo al pie de una página y ninguna entrada se parte.
- Palabras clave que no se cortan con guion al final de línea (p. ej. "spec-driven").
