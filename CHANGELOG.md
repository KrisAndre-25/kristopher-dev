# Changelog

Todos los cambios relevantes del portafolio. El formato sigue
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa
[versionado semántico](https://semver.org/lang/es/). Los commits siguen
[Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/).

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

[2.0.0]: https://github.com/KrisAndre-25/kristopher-dev/compare/6d8d0f6...v2.0.0
