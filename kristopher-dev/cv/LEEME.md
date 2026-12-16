# CV (versión ATS)

- `cv.html`: archivo fuente. Una columna, sin tablas, sin íconos ni barras de nivel, títulos estándar y fechas con formato "Mmm AAAA – Mmm AAAA".
- `build-cv.cjs`: genera `public/cv/CV_Kristopher_Astudillo.pdf`, el que descarga el botón "Descargar CV" del sitio.

Para regenerarlo después de editar `cv.html`:

```bash
npx -y -p playwright node cv/build-cv.cjs
```

Usa el Chromium de Playwright y, si no está descargado, Chrome o Edge del sistema.
