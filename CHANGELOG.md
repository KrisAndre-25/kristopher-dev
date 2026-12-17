# Changelog

Todos los cambios relevantes del portafolio. El formato sigue
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa
[versionado semántico](https://semver.org/lang/es/). Los commits siguen
[Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/).

## [2.3.0] — 2026-12-17

Rediseño con criterios de diseño (revisado con Roco): menos texto, más jerarquía
y una sola interacción fuerte por sección.

### Cambiado
- Hero con nombre a escala de cartel, rol en dos líneas y retrato ASCII con
  bordes difuminados.
- Títulos de sección con un ícono de Google Material Symbols en lugar del número,
  a la misma distancia de la barra al navegar.
- Qué hago: un resumen breve y cercano con las ideas clave destacadas.
- Stack: solo los nombres de las herramientas, con filas que se levantan al
  pasar el cursor y, en el celular, al hacer scroll.
- Habilidades como índice tipográfico con el porqué en grande y lo importante
  resaltado.
- Proyectos como íconos que abren un detalle; O.inc y Parés & Álvarez por
  separado; DMAIX destacado con capturas que cambian y nombre en degradado.
- Certificaciones: el carrusel se mantiene y la lista pasa a íconos.
- Contacto: solo los íconos de Gmail, WhatsApp y LinkedIn.
- Animaciones de entrada al aparecer cada sección.
- Navegación: subrayado al pasar el cursor y scroll sin retrocesos.

### Eliminado
- Secciones Trayectoria y Disponibilidad, y el formulario de contacto.

## [2.2.0] — 2026-12-16

### Cambiado
- Home en un solo pantallazo (también a 1366×768 y 375×812): nombre, rol, una
  bajada breve y las acciones Descargar CV y GitHub; la barra ya no las repite.
- Disponibilidad con una declaración destacada, acciones y ficha formal.
- Contacto en una sola tarjeta: canales directos y formulario compacto.
- Footer con el wordmark KRISTOPHER DEV.
- Pelota de la línea de tiempo más suave (resorte y animación en GPU).

### Corregido
- Franja azul bajo el footer y en el rebote del scroll.
- Fechas: O.inc de agosto a diciembre de 2026 y EXPO APS el 5 y 6 de octubre.

## [2.1.0] — 2026-12-16

### Añadido
- Sección Disponibilidad con estado en vivo, hora local de Santiago y datos de
  modalidad, ubicación, incorporación y rol.
- GitHub visible en el hero, la barra de navegación, el menú móvil y la tarjeta
  de contacto.
- CV con enlaces pulsables y metadatos (autor, asunto, palabras clave, idioma).

### Cambiado
- Tarjetas de proyectos rediseñadas: vitrina con el color de cada empresa,
  descripción breve y tecnologías principales; los logos con fondo propio
  llenan su cuadro.
- Línea de tiempo con haz de progreso, puntos que se encienden al avanzar y
  años destacados.
- Las habilidades rotan solas cada 4 s y ya no se detienen con el cursor.
- CV: separador "Cargo | Empresa" y paginación sin títulos huérfanos.

### Eliminado
- Globo 3D de disponibilidad y su dependencia `cobe`.

## [2.0.0] — 2026-12-16

Rediseño completo del portafolio hacia el perfil Full Stack + AI Engineering,
desarrollado con Claude Code como agente de programación.

### Añadido
- Chat con IA sobre Netlify Functions con Groq (GPT-OSS), respaldo de respuestas
  preparadas sin IA, límites por IP y por pestaña, y cabecera de diagnóstico.
- Experiencias O.inc (AI Engineer) y Lagartopiedra (Software Developer) como
  contratos por proyecto.
- Proyecto Lagartopiedra y capturas reales de DMAIX en la sección de proyectos.
- Título Analista Programador y certificación Programación Fullstack de DuocUC.
- CV en PDF optimizado para ATS, generado desde `cv/cv.html`.
- Botón Descargar CV en la barra, botón flotante de WhatsApp y barra de
  progreso de scroll.

### Cambiado
- Paleta negro, azul y blanco más formal; modo claro y oscuro accesibles.
- Barra de navegación con nombres de sección y menú "Más".
- Tarjetas de proyectos con color e ícono por empresa y enlace "Ir al sitio".
- Chat a pantalla completa en móvil (`100dvh`, teclado y safe-area).
- Sección de contacto compacta y certificados en grilla simétrica.

### Eliminado
- 112 componentes, demos y hojas de estilo sin uso de versiones anteriores.
- Dependencias sin uso: Three.js, React Three Fiber, Drei y GSAP.
- Imágenes, video y una landing antigua que ya no se referenciaban (~9 MB).
- Integración con Gemini en el chat del portafolio.

## [1.0.0] — 2026

Primera versión pública del portafolio: SPA en React + Vite + TypeScript con
proyectos, trayectoria, certificaciones y formulario de contacto.

[2.2.0]: https://github.com/KrisAndre-25/kristopher-dev/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/KrisAndre-25/kristopher-dev/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/KrisAndre-25/kristopher-dev/compare/6d8d0f6...v2.0.0
