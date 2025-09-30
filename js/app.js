let xmlContent = null;
let generatedSite = null;
let currentTab = null;

const fileInput = document.getElementById('xmlFile');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const fileName = document.getElementById('fileName');
const status = document.getElementById('status');
const previewSection = document.getElementById('previewSection');
const tabs = document.getElementById('tabs');
const previewContent = document.getElementById('previewContent');

fileInput.addEventListener('change', handleFileSelect);
generateBtn.addEventListener('click', generateSite);
downloadBtn.addEventListener('click', downloadSite);

function handleFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;

  console.log('Archivo seleccionado:', file.name);
  fileName.textContent = `Archivo seleccionado: ${file.name}`;

  const reader = new FileReader();
  reader.onload = function (e) {
    xmlContent = e.target.result;
    generateBtn.disabled = false;
    showStatus('✅ Archivo cargado correctamente. Haz clic en "Generar Sitio Web"', 'success');
    console.log('XML cargado exitosamente');
  };
  reader.onerror = function () {
    showStatus('❌ Error al leer el archivo', 'error');
    console.error('Error leyendo archivo');
  };
  reader.readAsText(file);
}

function showStatus(message, type) {
  status.innerHTML = `<div class="status ${type}">${message}</div>`;
}

function generateSite() {
  console.log('Generando sitio...');
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlContent, 'text/xml');

    const parseError = xmlDoc.querySelector('parsererror');
    if (parseError) {
      throw new Error('Error al parsear el XML. Verifica que el archivo sea válido.');
    }

    console.log('XML parseado correctamente');
    const siteData = parseXML(xmlDoc);
    console.log('Datos extraídos:', siteData);

    generatedSite = buildSite(siteData);
    console.log('Sitio generado');

    showStatus('✅ Sitio web generado exitosamente! Se ha incluido una imagen de perfil demo en images/foto-perfil.JPG', 'success');
    displayPreview(generatedSite);
    downloadBtn.style.display = 'inline-block';

  } catch (error) {
    showStatus(`❌ Error: ${error.message}`, 'error');
    console.error('Error completo:', error);
  }
}

function parseXML(xmlDoc) {
  const site = {};

  const metadatos = xmlDoc.querySelector('metadatos');
  site.metadatos = {
    titulo: metadatos.querySelector('titulo')?.textContent || '',
    descripcion: metadatos.querySelector('descripcion')?.textContent || '',
    autor: metadatos.querySelector('autor')?.textContent || '',
    email: metadatos.querySelector('email')?.textContent || '',
    codigoEstudiante: metadatos.querySelector('codigo-estudiante')?.textContent || '',
    año: metadatos.querySelector('año')?.textContent || '',
    idioma: metadatos.querySelector('idioma')?.textContent || 'es'
  };

  const tema = xmlDoc.querySelector('tema');
  site.tema = {
    primario: tema.querySelector('colores primario')?.textContent || '#0066cc',
    secundario: tema.querySelector('colores secundario')?.textContent || '#004c99',
    acento: tema.querySelector('colores acento')?.textContent || '#ffcc00',
    fondo: tema.querySelector('colores fondo')?.textContent || '#f8f9fa',
    fuente: tema.querySelector('fuente')?.textContent || 'Arial, sans-serif'
  };

  site.navegacion = Array.from(xmlDoc.querySelectorAll('navegacion item')).map(item => ({
    href: item.getAttribute('href'),
    texto: item.textContent,
    activo: item.getAttribute('activo') === 'true'
  }));

  site.paginas = Array.from(xmlDoc.querySelectorAll('pagina')).map(pagina => {
    const nombre = pagina.getAttribute('nombre');
    const titulo = pagina.getAttribute('titulo');
    const secciones = Array.from(pagina.querySelectorAll('seccion')).map(sec =>
      parseSeccion(sec)
    );

    return { nombre, titulo, secciones };
  });

  return site;
}

function parseSeccion(seccion) {
  const tipo = seccion.getAttribute('tipo');
  const titulo = seccion.querySelector(':scope > titulo')?.textContent || '';
  const result = { tipo, titulo, contenido: [] };

  // Foto de perfil
  const fotoPerfil = seccion.querySelector('foto-perfil');
  if (fotoPerfil) {
    result.fotoPerfil = {
      ruta: fotoPerfil.querySelector('ruta')?.textContent || '',
      alt: fotoPerfil.querySelector('alt')?.textContent || '',
      ancho: fotoPerfil.querySelector('ancho')?.textContent || '300',
      alto: fotoPerfil.querySelector('alto')?.textContent || '300',
      pie: fotoPerfil.querySelector('pie')?.textContent || ''
    };
  }

  const parrafos = seccion.querySelectorAll(':scope > contenido > parrafo');
  parrafos.forEach(p => {
    result.contenido.push({ tipo: 'parrafo', texto: p.textContent });
  });

  const listas = seccion.querySelectorAll(':scope > lista, :scope > contenido > lista');
  listas.forEach(lista => {
    const items = Array.from(lista.querySelectorAll('item')).map(item => ({
      texto: item.textContent,
      icono: item.getAttribute('icono') || ''
    }));
    result.contenido.push({ tipo: 'lista', items });
  });

  if (tipo === 'destacados') {
    const lista = seccion.querySelector('lista');
    if (lista) {
      result.destacados = Array.from(lista.querySelectorAll('item')).map(item => ({
        texto: item.textContent,
        icono: item.getAttribute('icono') || ''
      }));
    }
  }

  if (tipo === 'informacion-personal') {
    const datos = seccion.querySelector('datos-personales');
    if (datos) {
      result.datosPersonales = Array.from(datos.querySelectorAll('dato')).map(dato => ({
        etiqueta: dato.getAttribute('etiqueta'),
        valor: dato.textContent,
        tipo: dato.getAttribute('tipo') || 'text'
      }));
    }
  }

  if (tipo === 'formacion') {
    const estudio = seccion.querySelector('estudio');
    if (estudio) {
      result.estudio = {
        nombre: estudio.querySelector('nombre')?.textContent || '',
        institucion: estudio.querySelector('institucion')?.textContent || '',
        estado: estudio.querySelector('estado')?.textContent || '',
        descripcion: estudio.querySelector('descripcion')?.textContent || ''
      };
    }
  }

  if (tipo === 'aficiones') {
    result.aficiones = Array.from(seccion.querySelectorAll('aficion')).map(aficion => ({
      icono: aficion.getAttribute('icono') || '',
      nombre: aficion.querySelector('nombre')?.textContent || '',
      descripcion: aficion.querySelector('descripcion')?.textContent || '',
      detalles: Array.from(aficion.querySelectorAll('detalle')).map(d => ({
        etiqueta: d.getAttribute('etiqueta'),
        valor: d.textContent
      })),
      video: aficion.querySelector('video') ? {
        titulo: aficion.querySelector('video titulo')?.textContent || '',
        url: aficion.querySelector('video url')?.textContent || '',
        descripcion: aficion.querySelector('video descripcion')?.textContent || ''
      } : null
    }));
  }

  if (tipo === 'proyectos') {
    result.proyectos = Array.from(seccion.querySelectorAll('proyecto')).map(proyecto => ({
      nombre: proyecto.querySelector('nombre')?.textContent || '',
      tecnologias: proyecto.querySelector('tecnologias')?.textContent || '',
      descripcion: proyecto.querySelector('descripcion')?.textContent || '',
      caracteristicas: Array.from(proyecto.querySelectorAll('caracteristicas item')).map(i => i.textContent),
      estado: proyecto.querySelector('estado')?.textContent || ''
    }));
  }

  return result;
}

function buildSite(data) {
  const css = generateCSS(data.tema);
  const pages = {};

  data.paginas.forEach(pagina => {
    pages[`${pagina.nombre}.html`] = generateHTML(pagina, data);
  });

  return { css, pages };
}

function generateCSS(tema) {
  return `@charset "UTF-8";

/* --- RESET GLOBAL --- */
html {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  height: 100%;
}

*, *::before, *::after {
  box-sizing: inherit;
}

body {
  font-family: ${tema.fuente};
  font-size: 1.1rem;
  line-height: 1.6;
  min-height: 100vh;
  margin: 0;
  color: #333;
}

/* --- GRID BASE --- */
.grid-container {
  display: grid;
  grid-template-areas:
    "header"
    "nav"
    "main"
    "footer";
  grid-template-rows: auto auto 1fr auto;
  min-height: 100vh;
}

/* --- ÁREAS DEL GRID --- */
.header {
  grid-area: header;
  background: linear-gradient(135deg, ${tema.primario}, ${tema.secundario});
  color: white;
  padding: 2rem 1rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.header h1 {
  margin: 0;
  font-size: 2rem;
  font-weight: 300;
}

.nav {
  grid-area: nav;
  background-color: ${tema.secundario};
  padding: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.main {
  grid-area: main;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.footer {
  grid-area: footer;
  text-align: center;
  padding: 2rem 1rem;
  background-color: ${tema.fondo};
  color: #666;
  border-top: 1px solid #e9ecef;
  margin-top: auto;
}

/* --- NAVEGACIÓN --- */
nav ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

nav ul li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  position: relative;
}

nav ul li a:hover,
nav ul li a:focus {
  background-color: rgba(255, 255, 255, 0.1);
  color: ${tema.acento};
  transform: translateY(-2px);
}

nav ul li a[aria-current="page"] {
  background-color: rgba(255, 204, 0, 0.2);
  color: ${tema.acento};
}

/* --- CONTENIDO PRINCIPAL --- */
main h2 {
  color: ${tema.primario};
  margin-top: 2rem;
  margin-bottom: 1rem;
  font-size: 1.8rem;
  font-weight: 600;
}

main h3 {
  color: ${tema.secundario};
  margin-top: 1.5rem;
  margin-bottom: 0.8rem;
  font-size: 1.4rem;
  font-weight: 500;
}

main p {
  margin-bottom: 1rem;
  text-align: justify;
}

main ul {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

main li {
  margin-bottom: 0.5rem;
}

/* --- SECCIÓN DESTACADOS --- */
.destacados {
  clear: both;
  background-color: ${tema.fondo};
  padding: 2rem;
  border-radius: 8px;
  margin-top: 2rem;
  border-left: 4px solid ${tema.primario};
}

.destacados h3 {
  margin-top: 0;
}

.destacados ul {
  list-style: none;
  padding-left: 0;
}

.destacados li {
  padding: 0.5rem 0;
  font-size: 1.1rem;
}

/* --- DATOS PERSONALES --- */
.datos-personales {
  background-color: ${tema.fondo};
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.datos-personales dt {
  font-weight: bold;
  color: ${tema.primario};
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.datos-personales dt:first-child {
  margin-top: 0;
}

.datos-personales dd {
  margin-left: 1rem;
  margin-bottom: 0.5rem;
}

/* --- FORMACIÓN Y OBJETIVOS --- */
.formacion, .objetivos {
  margin-bottom: 3rem;
}

.estudio {
  background-color: ${tema.fondo};
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #28a745;
}

.estudio h3 {
  margin-top: 0;
  color: #28a745;
}

/* --- AFICIONES --- */
.aficion-item {
  background-color: ${tema.fondo};
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #ffc107;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.aficion-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.aficion-item h3 {
  margin-top: 0;
  color: #e67e22;
}

/* --- PROYECTOS --- */
.proyecto {
  background-color: ${tema.fondo};
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #6f42c1;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.proyecto:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.proyecto h3 {
  margin-top: 0;
  color: #6f42c1;
  font-size: 1.5rem;
}

.proyecto-detalles ul {
  margin-top: 1rem;
}

.proyecto-detalles li {
  margin-bottom: 0.3rem;
}

/* --- VIDEO --- */
.video-container {
  margin: 25px 0;
  padding: 20px;
  background-color: ${tema.fondo};
  border-radius: 10px;
  border-left: 4px solid ${tema.primario};
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.video-container h4 {
  margin-bottom: 20px;
  color: #2c5530;
  font-size: 1.3em;
  text-align: center;
}

.video-embed {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 56.25%;
  margin-bottom: 15px;
  border-radius: 8px;
  overflow: hidden;
}

.video-embed iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
  border-radius: 8px;
}

.video-description {
  font-size: 1em;
  color: #555;
  margin-top: 15px;
  text-align: center;
  line-height: 1.5;
  padding: 0 10px;
}

/* --- FOTO DE PERFIL --- */
.profile-photo {
  float: left;
  margin: 0 2rem 1rem 0;
  text-align: center;
}

.profile-photo img {
  border-radius: 50%;
  border: 4px solid ${tema.primario};
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  display: block;
  max-width: 100%;
  height: auto;
}

.profile-photo figcaption {
  margin-top: 0.5rem;
  font-size: 0.9rem;
  color: #666;
  font-style: italic;
}

/* Clearfix para la sección que contiene la foto */
main section::after {
  content: "";
  display: table;
  clear: both;
}

/* --- ENLACES --- */
a {
  color: ${tema.primario};
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover,
a:focus {
  color: ${tema.secundario};
  text-decoration: underline;
}

footer a {
  color: #666;
}

footer a:hover,
footer a:focus {
  color: #333;
}

/* --- ACCESIBILIDAD --- */
:focus {
  outline: 2px solid ${tema.primario};
  outline-offset: 2px;
}

/* --- MEDIA QUERIES --- */
@media (max-width: 480px) {
  body {
    font-size: 1rem;
  }
  
  .main {
    padding: 1rem;
  }
  
  .header {
    padding: 1.5rem 1rem;
  }
  
  .header h1 {
    font-size: 1.5rem;
  }
  
  nav ul {
    gap: 1rem;
  }
  
  nav ul li a {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }
  
  .profile-photo {
    float: none;
    margin: 0 auto 1.5rem;
    max-width: 250px;
  }
}

@media (min-width: 768px) {
  .header h1 {
    font-size: 2.5rem;
  }
  
  nav ul {
    gap: 3rem;
  }
}

@media (min-width: 992px) {
  .main {
    padding: 3rem;
  }
  
  .header h1 {
    font-size: 3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}`;
}

function generateHTML(pagina, siteData) {
  const { metadatos, navegacion } = siteData;

  let navHTML = '<nav class="nav" aria-label="Navegación principal"><ul>';
  navegacion.forEach(item => {
    const ariaCurrent = item.href === `${pagina.nombre}.html` ? ' aria-current="page"' : '';
    navHTML += `<li><a href="${item.href}"${ariaCurrent}>${item.texto}</a></li>`;
  });
  navHTML += '</ul></nav>';

  let mainContent = '';
  pagina.secciones.forEach(seccion => {
    mainContent += generateSeccionHTML(seccion);
  });

  return `<!DOCTYPE html>
<html lang="${metadatos.idioma}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${metadatos.descripcion}">
  <title>${pagina.titulo} - ${metadatos.autor}</title>
  <link rel="stylesheet" href="css/estilo.css">
</head>
<body class="grid-container">
  <header class="header">
    <h1>${pagina.titulo}</h1>
  </header>

  ${navHTML}

  <main class="main">
    ${mainContent}
  </main>

  <footer class="footer">
    <p>&copy; ${metadatos.año} ${metadatos.autor} ${metadatos.codigoEstudiante} - Contacto: <a href="mailto:${metadatos.email}">${metadatos.email}</a></p>
  </footer>
</body>
</html>`;
}

function generateSeccionHTML(seccion) {
  let html = '<section>';

  if (seccion.titulo) {
    html += `<h2>${seccion.titulo}</h2>`;
  }

  // Generar foto de perfil si existe
  if (seccion.fotoPerfil) {
    const foto = seccion.fotoPerfil;
    html += `<figure class="profile-photo">
          <img src="${foto.ruta}" alt="${foto.alt}" width="${foto.ancho}" height="${foto.alto}" />
          <figcaption>${foto.pie}</figcaption>
        </figure>`;
  }

  seccion.contenido.forEach(item => {
    if (item.tipo === 'parrafo') {
      html += `<p>${item.texto}</p>`;
    } else if (item.tipo === 'lista') {
      html += '<ul>';
      item.items.forEach(li => {
        html += `<li>${li.icono ? li.icono + ' ' : ''}${li.texto}</li>`;
      });
      html += '</ul>';
    }
  });

  if (seccion.destacados) {
    html += '<div class="destacados"><h3>Destacados</h3><ul>';
    seccion.destacados.forEach(item => {
      html += `<li>${item.icono} ${item.texto}</li>`;
    });
    html += '</ul></div>';
  }

  if (seccion.datosPersonales) {
    html += '<dl class="datos-personales">';
    seccion.datosPersonales.forEach(dato => {
      html += `<dt>${dato.etiqueta}:</dt>`;
      if (dato.tipo === 'email') {
        html += `<dd><a href="mailto:${dato.valor}">${dato.valor}</a></dd>`;
      } else {
        html += `<dd>${dato.valor}</dd>`;
      }
    });
    html += '</dl>';
  }

  if (seccion.estudio) {
    const e = seccion.estudio;
    html += `<div class="estudio">
          <h3>${e.nombre}</h3>
          <p><strong>${e.institucion}</strong> - ${e.estado}</p>
          <p>${e.descripcion}</p>
        </div>`;
  }

  if (seccion.aficiones) {
    seccion.aficiones.forEach(aficion => {
      html += `<div class="aficion-item">
            <h3>${aficion.icono} ${aficion.nombre}</h3>
            <p>${aficion.descripcion}</p>`;

      aficion.detalles.forEach(detalle => {
        html += `<p><strong>${detalle.etiqueta}:</strong> ${detalle.valor}</p>`;
      });

      if (aficion.video) {
        html += `<div class="video-container">
              <h4>${aficion.video.titulo}</h4>
              <div class="video-embed">
                <iframe src="${aficion.video.url}" 
                  title="${aficion.video.titulo}"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen>
                </iframe>
              </div>
              <p class="video-description">${aficion.video.descripcion}</p>
            </div>`;
      }

      html += '</div>';
    });
  }

  if (seccion.proyectos) {
    seccion.proyectos.forEach(proyecto => {
      html += `<article class="proyecto">
            <h3>${proyecto.nombre}</h3>
            <div class="proyecto-detalles">
              <p><strong>Tecnologías:</strong> ${proyecto.tecnologias}</p>
              <p><strong>Descripción:</strong> ${proyecto.descripcion}</p>
              <p><strong>Características destacadas:</strong></p>
              <ul>`;

      proyecto.caracteristicas.forEach(car => {
        html += `<li>${car}</li>`;
      });

      html += `</ul>
              <p><strong>Estado:</strong> ${proyecto.estado}</p>
            </div>
          </article>`;
    });
  }

  html += '</section>';
  return html;
}

function displayPreview(site) {
  previewSection.style.display = 'block';

  tabs.innerHTML = '';
  const pageNames = Object.keys(site.pages);

  pageNames.forEach((pageName, index) => {
    const tab = document.createElement('div');
    tab.className = 'tab' + (index === 0 ? ' active' : '');
    tab.textContent = pageName;
    tab.onclick = function () { showPage(pageName); };
    tabs.appendChild(tab);
  });

  const cssTab = document.createElement('div');
  cssTab.className = 'tab';
  cssTab.textContent = 'estilo.css';
  cssTab.onclick = function () { showCSS(); };
  tabs.appendChild(cssTab);

  showPage(pageNames[0]);
}

function showPage(pageName) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
  currentTab = pageName;

  const htmlContent = generatedSite.pages[pageName];

  // Crear la imagen demo como data URI
  const demoImageSVG = createDemoProfileImage();
  const svgDataUri = 'data:image/svg+xml;base64,' + btoa(demoImageSVG);

  // Reemplazar el CSS link y la ruta de la imagen
  let fullHTML = htmlContent
    .replace('<link rel="stylesheet" href="css/estilo.css">', `<style>${generatedSite.css}</style>`)
    .replace(/src="images\/foto-perfil\.JPG"/g, `src="${svgDataUri}"`);

  previewContent.innerHTML = `
        <iframe class="preview-iframe"></iframe>
        <div style="margin-top: 20px;">
          <h3>Código HTML:</h3>
          <div class="code-preview">${escapeHTML(htmlContent)}</div>
        </div>
      `;

  const iframe = previewContent.querySelector('iframe');
  iframe.contentDocument.open();
  iframe.contentDocument.write(fullHTML);
  iframe.contentDocument.close();
}

function showCSS() {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');

  previewContent.innerHTML = `
        <h3>Código CSS:</h3>
        <div class="code-preview">${escapeHTML(generatedSite.css)}</div>
      `;
}

function escapeHTML(html) {
  return html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function downloadSite() {
  showStatus('⏳ Preparando descarga...', 'success');

  try {
    const zip = createZip(generatedSite);
    const blob = new Blob([zip], { type: 'application/zip' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitio-web-personal.zip';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showStatus('✅ Sitio descargado correctamente!', 'success');
  } catch (error) {
    showStatus('❌ Error al crear el archivo ZIP: ' + error.message, 'error');
    console.error(error);
  }
}

function createZip(site) {
  const files = [];

  Object.keys(site.pages).forEach(pageName => {
    files.push({
      name: pageName,
      content: site.pages[pageName]
    });
  });

  files.push({
    name: 'css/estilo.css',
    content: site.css
  });

  // Añadir imagen de perfil demo (SVG)
  const demoImageSVG = createDemoProfileImage();
  files.push({
    name: 'images/foto-perfil.JPG',
    content: demoImageSVG,
    isSVG: true
  });

  return createSimpleZip(files);
}

function createDemoProfileImage() {
  // Crear un SVG profesional como placeholder
  return `<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
  <!-- Fondo con gradiente -->
  <defs>
    <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="iconGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#ffffff;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0.8" />
    </linearGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.3"/>
    </filter>
  </defs>
  
  <!-- Fondo circular -->
  <circle cx="150" cy="150" r="150" fill="url(#bgGradient)"/>
  
  <!-- Círculo decorativo interno -->
  <circle cx="150" cy="150" r="140" fill="none" stroke="white" stroke-width="2" opacity="0.2"/>
  
  <!-- Icono de persona estilizado -->
  <g transform="translate(150, 140)" filter="url(#shadow)">
    <!-- Cabeza -->
    <circle cx="0" cy="-15" r="40" fill="url(#iconGradient)"/>
    
    <!-- Cuerpo -->
    <path d="M -55 90 Q -55 25, 0 25 Q 55 25, 55 90 L 45 110 L -45 110 Z" 
          fill="url(#iconGradient)"/>
    
    <!-- Detalles del cuello -->
    <ellipse cx="0" cy="25" rx="25" ry="15" fill="url(#iconGradient)"/>
  </g>
  
  <!-- Decoración inferior -->
  <rect x="50" y="260" width="200" height="2" fill="white" opacity="0.3" rx="1"/>
  
  <!-- Texto decorativo -->
  <text x="150" y="245" font-family="Arial, sans-serif" font-size="18" 
        fill="white" text-anchor="middle" font-weight="bold" opacity="0.95">
    FOTO DE PERFIL
  </text>
  <text x="150" y="280" font-family="Arial, sans-serif" font-size="13" 
        fill="white" text-anchor="middle" opacity="0.7">
    Reemplazar con tu fotografía
  </text>
</svg>`;
}

function createSimpleZip(files) {
  const encoder = new TextEncoder();
  const zipParts = [];
  const centralDirectory = [];
  let offset = 0;

  files.forEach(file => {
    const content = file.isSVG ? encoder.encode(file.content) : encoder.encode(file.content);
    const fileName = encoder.encode(file.name);

    const localHeader = new Uint8Array(30 + fileName.length);
    const view = new DataView(localHeader.buffer);

    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint32(14, crc32(content), true);
    view.setUint32(18, content.length, true);
    view.setUint32(22, content.length, true);
    view.setUint16(26, fileName.length, true);
    view.setUint16(28, 0, true);

    localHeader.set(fileName, 30);

    zipParts.push(localHeader);
    zipParts.push(content);

    centralDirectory.push({
      fileName: fileName,
      crc: crc32(content),
      compressedSize: content.length,
      uncompressedSize: content.length,
      offset: offset
    });

    offset += localHeader.length + content.length;
  });

  let centralDirSize = 0;
  const centralDirParts = [];

  centralDirectory.forEach(entry => {
    const header = new Uint8Array(46 + entry.fileName.length);
    const view = new DataView(header.buffer);

    view.setUint32(0, 0x02014b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 20, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint16(14, 0, true);
    view.setUint32(16, entry.crc, true);
    view.setUint32(20, entry.compressedSize, true);
    view.setUint32(24, entry.uncompressedSize, true);
    view.setUint16(28, entry.fileName.length, true);
    view.setUint16(30, 0, true);
    view.setUint16(32, 0, true);
    view.setUint16(34, 0, true);
    view.setUint16(36, 0, true);
    view.setUint32(38, 0, true);
    view.setUint32(42, entry.offset, true);

    header.set(entry.fileName, 46);

    centralDirParts.push(header);
    centralDirSize += header.length;
  });

  const endOfCentralDir = new Uint8Array(22);
  const endView = new DataView(endOfCentralDir.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, files.length, true);
  endView.setUint16(10, files.length, true);
  endView.setUint32(12, centralDirSize, true);
  endView.setUint32(16, offset, true);
  endView.setUint16(20, 0, true);

  const totalSize = offset + centralDirSize + 22;
  const result = new Uint8Array(totalSize);

  let pos = 0;
  zipParts.forEach(part => {
    result.set(part, pos);
    pos += part.length;
  });

  centralDirParts.forEach(part => {
    result.set(part, pos);
    pos += part.length;
  });

  result.set(endOfCentralDir, pos);

  return result;
}

function crc32(data) {
  let crc = 0xFFFFFFFF;
  const table = [];

  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }

  for (let i = 0; i < data.length; i++) {
    crc = table[(crc ^ data[i]) & 0xFF] ^ (crc >>> 8);
  }

  return (crc ^ 0xFFFFFFFF) >>> 0;
}

console.log('Generador inicializado correctamente');