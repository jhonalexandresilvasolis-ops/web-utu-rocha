# 🏫 Web UTU Rocha — Rediseño personal

> ⚠️ **Proyecto personal, no oficial.** Este sitio fue desarrollado por mí de forma independiente como ejercicio de diseño y desarrollo web. No está respaldado ni afiliado oficialmente a UTU ni a ninguna institución educativa.

<div align="center">

<a href="https://utu-rocha.netlify.app">
  <img src="https://img.shields.io/badge/🆕%20Sitio%20nuevo-utu--rocha.netlify.app-00C7B7?style=for-the-badge&amp;logo=netlify&amp;logoColor=white" alt="Sitio nuevo" />
</a>
&nbsp;
<a href="https://escuelatecnicaderocha.webnode.es/">
  <img src="https://img.shields.io/badge/🕰️%20Sitio%20original%20(2011)-webnode-888888?style=for-the-badge&amp;logoColor=white" alt="Sitio original" />
</a>

</div>

---

## 💡 ¿Por qué hice esto?

La web oficial de mi institución educativa llevaba años sin actualizarse. Estaba construida con Webnode (un editor de arrastrar y soltar), no era responsive, no tenía metadatos, y la sección de novedades decía literalmente *"Esta sección está vacía"*.

Me pareció un buen desafío: rehacerla desde cero con código real, aplicando todo lo que estaba aprendiendo.

---

## ✨ Qué incluye el rediseño

- 📱 **Diseño responsive** — se adapta a celular, tablet y escritorio
- ♿ **Accesibilidad** — fuente AtkinsonHyperlegible (diseñada para legibilidad), navegación por teclado, enlace "saltar al contenido"
- 🔍 **SEO** — metadatos completos y Open Graph para redes sociales
- 🎠 **Carrusel interactivo** de propuestas educativas con navegación por teclado
- 🗺️ **Mapa interactivo** con la ubicación de la institución
- 🌗 **Toggle de tema** claro/oscuro
- 📦 **Contenido separado del código** — los datos de cursos, galería y proyectos viven en archivos JSON
- 🖼️ **Imágenes en formato WebP** con miniaturas separadas para mejor rendimiento
- 📊 **Google Analytics** integrado
- 🚀 **Desplegada en Netlify**

---

## 🛠️ Tecnologías usadas

<div align="center">

<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&amp;logo=css3&amp;logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black" alt="JavaScript" />
<img src="https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&amp;logo=netlify&amp;logoColor=white" alt="Netlify" />

</div>


---

## 📁 Estructura del proyecto

```
web-utu-rocha/
├── index.html
└── src/
    ├── componentes/          # Fragmentos HTML reutilizables
    ├── css/                  # Estilos por sección
    ├── data/                 # Contenido separado del código
    │   ├── cursosHorarios.json
    │   ├── gallery-data.json
    │   └── proyectos-musicales.json
    ├── fonts/
    │   └── AtkinsonHyperlegibleNext/  # Fuente para accesibilidad
    ├── img/
    │   ├── thumbs/           # Miniaturas optimizadas
    │   └── *.webp            # Imágenes en formato WebP
    ├── js/                   # Lógica e interactividad
    ├── theme-toggle.html     # Componente de tema claro/oscuro
    └── area-educativa-*.html # Página por cada área educativa
```

---

## 🚀 Correr localmente

```bash
git clone https://github.com/jhonalexandresilvasolis-ops/web-utu-rocha.git
cd web-utu-rocha
# Abrí index.html en tu navegador, o usá Live Server en VS Code
```

No requiere instalación de dependencias ni servidor — es HTML, CSS y JS puro.

---

## 📝 Notas

Este proyecto fue una de mis primeras webs completas. Aprendí mucho en el proceso: organizar un proyecto de varias páginas, pensar en el usuario, escribir HTML semántico y hacer que algo funcione bien en cualquier pantalla.

Todavía tiene cosas que mejorar e incluso finalizar — pero funciona, se ve bien, y es real.
