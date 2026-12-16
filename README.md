<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Status](https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge)
![Built with Claude Code](https://img.shields.io/badge/Built_with-Claude_Code-D97757?style=for-the-badge&logo=anthropic&logoColor=white)

# 👋 Hola, soy Kristopher Astudillo — Full Stack Developer · AI Engineer

*"El mejor código no es el más ingenioso, es el que otra persona puede leer, mantener y confiar a las 3 AM de un incidente."*

[**🚀 Ver portafolio en vivo**](https://kristopher-astudillo-portfolio.netlify.app) · [**📄 Descargar CV**](kristopher-dev/public/cv/CV_Kristopher_Astudillo.pdf) · [**💼 LinkedIn**](https://www.linkedin.com/in/kristopher-astudillo-dur%C3%A1n-b69083312/)

</div>

---

## 🚀 Sobre mí & mi pasión

Soy Analista Programador — Desarrollador **Full Stack** titulado en **DuocUC** (con certificación en
Programación Fullstack) y continúo Ingeniería en Informática, mención Desarrollo de Software. Construyo
aplicaciones de punta a punta con React, TypeScript, Java y Spring Boot, y mi foco es el **AI Engineering**
con **spec-driven development**: primero la especificación, después el código, y agentes de IA que
aceleran el trabajo sin bajar la calidad. Mi experiencia en **QA automatizado** (Speaknosis) se nota en
cómo pruebo lo que construyo antes de entregarlo.

**Por qué amo este rubro:** la satisfacción de tomar un problema real — una interfaz confusa, un flujo
que falla en un caso límite nadie probó, un pipeline de pruebas inestable — y resolverlo con código
limpio que otra persona pueda entender sin preguntar. Ver un proyecto pasar de una idea a algo que la
gente usa, y automatizar la confianza de que seguirá funcionando mañana, es lo que me mantiene en esto.

## ⚙️ La ingeniería detrás de este portafolio

Este sitio no es solo una vitrina — es una muestra en vivo de cómo trabajo.

- **Arquitectura:** SPA construida con **React + Vite** en vez de un framework con SSR, porque un
  portafolio estático no necesita servidor: el resultado es un bundle liviano, tiempos de carga
  instantáneos y despliegue trivial en un CDN estático (Netlify).
- **UI/UX & Animaciones:** microinteracciones con **Framer Motion**, cursor magnético en elementos
  interactivos, tarjetas 3D personalizadas y modales **"Cómo lo hice"** por proyecto — con z-index y
  foco (focus trap) controlados explícitamente para no romper la navegación por teclado ni superponerse
  con la navbar.
- **Estilos:** **Tailwind CSS** sobre una librería de componentes propia (`src/components/ui/`), modular
  y reutilizable, sin CSS duplicado entre secciones.
- **Contenido y activos:** todo el texto vive centralizado y desacoplado de los componentes en
  `src/data/content.ts` (bilingüe ES/EN); imágenes, capturas y el CV se sirven como activos estáticos
  optimizados desde `/public/`, sin llamadas a un backend.

- **Chat con IA:** asistente propio sobre Netlify Functions. La API key nunca llega al navegador; el
  servidor usa **Groq (GPT-OSS)** y, si falla, **respuestas preparadas sin IA**, con límite por IP y por
  sesión, así que el chat nunca queda sin responder.

## 🤖 Hecho con agentes de IA

Este portafolio lo desarrollé trabajando con **Claude Code** como agente de programación, que es la forma
en que trabajo a diario. Yo defino la especificación, las decisiones de diseño y reviso cada cambio; el
agente implementa, prueba y documenta conmigo.

- **Spec-driven:** cada cambio parte de una especificación clara (qué, por qué y criterios de aceptación)
  antes de tocar el código.
- **Skills propias:** creé skills reutilizables para el agente, como `skillROCK` (proceso completo para
  sitios de negocios reales, usado en lagartopiedra.cl), `DESIGNF` (pantallas en Figma desde un design
  system) y `levantar-aws-terraform` (despliegues en AWS con Terraform).
- **Plugins y MCP:** uso plugins de Claude Code y servidores MCP como Playwright, para que el agente
  revise visualmente el sitio en móvil y escritorio antes de cada entrega.
- **Commits trazables:** los commits hechos con el agente llevan la línea `Co-Authored-By: Claude`, para
  que quede registrado de forma transparente qué partes se trabajaron con IA.

> Historial de versiones en [`CHANGELOG.md`](./CHANGELOG.md).

> El código fuente completo vive en la carpeta [`kristopher-dev/`](./kristopher-dev) de este repositorio.

## 🛠️ Tech Stack & Herramientas

| Frontend | Backend & IA | Testing & QA | Herramientas & Cloud |
|---|---|---|---|
| React | Java + Spring Boot | Playwright (E2E) | Git / GitHub |
| Vite | Node.js | QA Automation (BDD) | Netlify (CI/CD) |
| TypeScript | Gemini API · Groq API | JUnit 5 | Docker · Terraform |
| Tailwind CSS | Claude Code · MCP | Vitest | AWS (laboratorio académico) |
| Framer Motion | Agentes y skills | — | Figma · Trello |

## 💡 Proyectos destacados

<table>
<tr>
<td width="33%" valign="top">

**🎓 StudyMatch**
Plataforma web de proyecto de título que conecta estudiantes para estudiar en pares. Frontend completo
en React + TypeScript, backend con Spring Boot (13+ endpoints REST, JWT), infraestructura con Terraform
sobre AWS.

[Ver detalle "Cómo lo hice" ↗](https://kristopher-astudillo-portfolio.netlify.app/#proyectos) · [Capturas](kristopher-dev/public/capturas/studymatch_home.png)

</td>
<td width="33%" valign="top">

**🏥 Práctica QA — Speaknosis**
Práctica profesional en una plataforma de salud digital con IA. Implementé el 100% de la suite E2E con
Playwright: 30+ casos sobre autenticación, pacientes, reportes y notificaciones, eliminando 15+ pruebas
inestables.

[Ver detalle "Cómo lo hice" ↗](https://kristopher-astudillo-portfolio.netlify.app/#proyectos) · [Capturas](kristopher-dev/public/capturas/speaknosis_img1.jpg)

</td>
<td width="33%" valign="top">

**🌐 Este portafolio**
SPA en React + Vite + TypeScript con animaciones a medida, i18n propio y un chat con IA (Groq)
con respaldo sin IA. Desarrollado con Claude Code. Documentado en detalle en [`kristopher-dev/README.md`](./kristopher-dev/README.md).

[Ver en vivo ↗](https://kristopher-astudillo-portfolio.netlify.app) · [Repositorio ↗](https://github.com/KrisAndre-25/kristopher-dev)

</td>
</tr>
</table>

## 📫 Conectemos

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/kristopher-astudillo-dur%C3%A1n-b69083312/)
[![GitHub](https://img.shields.io/badge/GitHub-KrisAndre--25-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/KrisAndre-25)
[![Email](https://img.shields.io/badge/Email-Escribir-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:kristopherastudillo@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-Ver_en_vivo-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://kristopher-astudillo-portfolio.netlify.app)

</div>
