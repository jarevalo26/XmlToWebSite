# 📖 Guía de Uso del Generador de Sitios Web

## 🎯 Objetivo del Proyecto

Este proyecto cumple con el requisito de diseñar un lenguaje XML para generar sitios web personales completos automáticamente, utilizando JavaScript como lenguaje de programación.

---

## 🚀 Inicio Rápido (5 minutos)

### Paso 1: Preparar los Archivos

Asegúrate de tener estos archivos en tu carpeta de proyecto:

```
mi-proyecto/
├── generador.html          ← Abre este archivo
├── sitio-personal.xml      ← Tu sitio (John Arevalo)
├── ejemplo-profesional.xml ← Ejemplo adicional
└── sitio-personal.xsd      ← Validación (opcional)
```

### Paso 2: Abrir el Generador

1. Haz doble clic en `generador.html`
2. Se abrirá en tu navegador predeterminado
3. Verás la interfaz del generador

### Paso 3: Generar Tu Sitio

1. Haz clic en **"Seleccionar Archivo XML"**
2. Elige `sitio-personal.xml`
3. Haz clic en **"Generar Sitio Web"**
4. ¡Listo! Verás la vista previa

### Paso 4: Descargar

1. Haz clic en **"Descargar Sitio Completo (ZIP)"**
2. Extrae el ZIP
3. Verás esta estructura:
```
sitio-web-personal/
├── index.html
├── sobre-mi.html
├── aficiones.html
├── proyectos.html
├── css/
│   └── estilo.css
└── images/
    └── foto-perfil.JPG  ← Imagen demo incluida
```
4. Abre cualquier archivo `.html` en tu navegador

### 📸 Sobre la Imagen de Perfil

El generador incluye automáticamente una **imagen demo profesional** (SVG) como `foto-perfil.JPG`:

- ✅ Se ve bien en la vista previa
- ✅ Funciona perfectamente para demostraciones
- ✅ Tiene un diseño moderno con gradiente
- ✅ Incluye texto "FOTO PERFIL - Reemplazar con tu foto"

**Para usar tu foto real:**
1. Descarga y extrae el ZIP
2. Reemplaza `images/foto-perfil.JPG` con tu foto
3. Asegúrate de mantener el mismo nombre: `foto-perfil.JPG`
4. Tamaño recomendado: 300x300 píxeles (cuadrada)

---

## 🧪 Pruebas Realizadas

### ✅ Prueba 1: Sitio Personal de John Arevalo

**Archivo**: `sitio-personal.xml`

**Contenido generado**:
- ✓ index.html - Página de inicio con destacados
- ✓ sobre-mi.html - Información personal y formación
- ✓ aficiones.html - 4 aficiones con video de YouTube
- ✓ proyectos.html - 4 proyectos técnicos
- ✓ css/estilo.css - Estilos personalizados

**Características verificadas**:
- ✓ Navegación funcional entre páginas
- ✓ Colores personalizados aplicados correctamente
- ✓ Video de YouTube embebido
- ✓ Listas con iconos emoji
- ✓ Datos personales con email clickeable
- ✓ Diseño responsive
- ✓ Footer con información de contacto

### ✅ Prueba 2: Portfolio Profesional

**Archivo**: `ejemplo-profesional.xml`

**Contenido generado**:
- ✓ Portfolio de diseñadora UX/UI
- ✓ 5 proyectos detallados
- ✓ 4 aficiones personales
- ✓ Tema morado personalizado

**Validaciones**:
- ✓ Estructura HTML semántica
- ✓ Meta tags para SEO
- ✓ Accesibilidad (aria-labels)
- ✓ Estilos CSS Grid responsive

---

## 🎨 Personalización del XML

### Cambiar Colores del Tema

```xml
<tema>
  <colores>
    <primario>#TU_COLOR_1</primario>    <!-- Header, títulos -->
    <secundario>#TU_COLOR_2</secundario> <!-- Navegación -->
    <acento>#TU_COLOR_3</acento>         <!-- Hover, activo -->
    <fondo>#TU_COLOR_4</fondo>           <!-- Cajas, fondos -->
  </colores>
  <fuente>Tu fuente preferida, sans-serif</fuente>
</tema>
```

**Ejemplos de Paletas**:

```xml
<!-- Paleta Azul Profesional (Original) -->
<primario>#0066cc</primario>
<secundario>#004c99</secundario>
<acento>#ffcc00</acento>
<fondo>#f8f9fa</fondo>

<!-- Paleta Púrpura Creativa -->
<primario>#6B46C1</primario>
<secundario>#553C9A</secundario>
<acento>#F59E0B</acento>
<fondo>#F3F4F6</fondo>

<!-- Paleta Verde Naturaleza -->
<primario>#059669</primario>
<secundario>#047857</secundario>
<acento>#F59E0B</acento>
<fondo>#ECFDF5</fondo>

<!-- Paleta Roja Energética -->
<primario>#DC2626</primario>
<secundario>#B91C1C</secundario>
<acento>#FBBF24</acento>
<fondo>#FEE2E2</fondo>
```

### Añadir una Nueva Página

```xml
<pagina nombre="contacto" titulo="Contacto">
  <seccion tipo="introduccion">
    <titulo>Contáctame</titulo>
    <contenido>
      <parrafo>¿Tienes un proyecto en mente? Hablemos.</parrafo>
    </contenido>
  </seccion>
</pagina>
```

**No olvides añadirla al menú**:

```xml
<navegacion>
  <item href="index.html">Inicio</item>
  <item href="sobre-mi.html">Sobre mí</item>
  <item href="aficiones.html">Aficiones</item>
  <item href="proyectos.html">Proyectos</item>
  <item href="contacto.html">Contacto</item> ← Nueva
</navegacion>
```

### Añadir Videos de YouTube

```xml
<aficion icono="🎬">
  <nombre>Cine</nombre>
  <descripcion>Soy un amante del cine...</descripcion>
  <video>
    <titulo>Mi película favorita</titulo>
    <url>https://www.youtube.com/embed/VIDEO_ID</url>
    <descripcion>Explicación del por qué me gusta</descripcion>
  </video>
</aficion>
```

**Cómo obtener el VIDEO_ID**:
1. Ve al video en YouTube
2. URL completa: `https://www.youtube.com/watch?v=QDmU3QhhR6k`
3. VIDEO_ID es: `QDmU3QhhR6k`
4. URL para embed: `https://www.youtube.com/embed/QDmU3QhhR6k`

### Añadir Más Proyectos

```xml
<proyecto>
  <nombre>Nombre del Proyecto</nombre>
  <tecnologias>React, Node.js, MongoDB</tecnologias>
  <descripcion>Descripción completa del proyecto...</descripcion>
  <caracteristicas>
    <item>Característica 1</item>
    <item>Característica 2</item>
    <item>Característica 3</item>
  </caracteristicas>
  <estado>En desarrollo / Terminado / Pausado</estado>
</proyecto>
```

---

## 🔍 Validación del XML

### Validar Antes de Generar

Puedes validar tu XML con el esquema XSD para evitar errores:

#### Opción 1: Visual Studio Code
1. Instala la extensión "XML" de Red Hat
2. Abre tu archivo XML
3. En la primera línea añade:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<?xml-model href="sitio-personal.xsd" type="application/xml" schematypens="http://www.w3.org/2001/XMLSchema"?>
```
4. VS Code te mostrará errores automáticamente

#### Opción 2: Validador Online
1. Ve a https://www.xmlvalidation.com/
2. Pega tu XML en el campo de texto
3. Sube tu archivo XSD
4. Haz clic en "Validate"

### Errores Comunes

❌ **Error**: "Etiqueta no cerrada"
```xml
<!-- Incorrecto -->
<titulo>Mi título
<contenido>...</contenido>

<!-- Correcto -->
<titulo>Mi título</titulo>
<contenido>...</contenido>
```

❌ **Error**: "Atributo requerido faltante"
```xml
<!-- Incorrecto -->
<pagina titulo="Mi página">

<!-- Correcto -->
<pagina nombre="mi-pagina" titulo="Mi página">
```

❌ **Error**: "Color hexadecimal inválido"
```xml
<!-- Incorrecto -->
<primario>azul</primario>
<secundario>#00f</secundario>

<!-- Correcto -->
<primario>#0000FF</primario>
<secundario>#0000FF</secundario>
```

❌ **Error**: "Email inválido"
```xml
<!-- Incorrecto -->
<email>micorreo</email>

<!-- Correcto -->
<email>micorreo@ejemplo.com</email>
```

---

## 💡 Consejos y Mejores Prácticas

### Estructura del Contenido

✅ **Haz párrafos cortos** (3-4 líneas)
```xml
<parrafo>Texto breve y conciso que es fácil de leer.</parrafo>
<parrafo>Otro párrafo con una idea diferente.</parrafo>
```

✅ **Usa iconos emoji** para dar vida visual
```xml
<item icono="🚀">Innovación</item>
<item icono="💡">Creatividad</item>
<item icono="🎯">Enfoque en resultados</item>
```

✅ **Escribe descripciones atractivas**
```xml
<!-- Evita -->
<descripcion>Hice un proyecto.</descripcion>

<!-- Mejor -->
<descripcion>Desarrollé una aplicación web completa que resuelve el problema X, utilizando tecnologías Y y Z, logrando un impacto medible en los usuarios.</descripcion>
```

### SEO y Accesibilidad

✅ **Escribe buenos títulos y descripciones**
```xml
<metadatos>
  <titulo>John Arevalo - Desarrollador Web Full Stack</titulo>
  <descripcion>Portfolio profesional de John Arevalo, estudiante de Máster en Ingeniería Web especializado en desarrollo frontend y backend</descripcion>
</metadatos>
```

✅ **Usa texto alternativo implícito**
El generador crea automáticamente HTML semántico con:
- Etiquetas `<header>`, `<nav>`, `<main>`, `<footer>`
- Atributos `aria-label` en navegación
- Atributos `aria-current` para página activa

### Performance

✅ **Limita el número de proyectos/aficiones**
- Máximo recomendado: 6-8 proyectos por página
- Si tienes más, crea categorías o páginas adicionales

✅ **Optimiza videos**
- Usa solo videos relevantes (1-2 por sección)
- Los videos embebidos se cargan bajo demanda

### Responsive Design

El sitio generado es automáticamente responsive:
- 📱 **Mobile**: 320px - 767px
- 📱 **Tablet**: 768px - 1023px
- 💻 **Desktop**: 1024px+

No necesitas hacer nada especial - ¡ya funciona!

---

## 🐛 Solución de Problemas Detallada

### Problema 1: "El archivo no se carga"

**Síntomas**:
- El nombre del archivo no aparece
- No se activa el botón "Generar"

**Soluciones**:
1. Verifica que el archivo tenga extensión `.xml`
2. Comprueba que no esté corrupto (ábrelo en un editor de texto)
3. Asegúrate de que esté en formato UTF-8
4. Intenta con otro navegador

### Problema 2: "Error al parsear el XML"

**Síntomas**:
- Mensaje de error después de hacer clic en "Generar"
- No se genera ninguna página

**Soluciones**:
1. Valida el XML con el XSD
2. Busca etiquetas sin cerrar: `<titulo>` sin `</titulo>`
3. Verifica caracteres especiales (usa `&amp;` para `&`, `&lt;` para `<`)
4. Comprueba que `<?xml version="1.0" encoding="UTF-8"?>` esté en la primera línea

### Problema 3: "Las páginas se generan pero los estilos no se aplican"

**Síntomas**:
- HTML plano sin colores
- Layout roto

**Soluciones**:
1. Verifica que la sección `<tema>` esté completa
2. Comprueba que los colores sean hexadecimales válidos (#RRGGBB)
3. Asegúrate de que los colores tengan 6 dígitos después del #

### Problema 4: "Los videos no se muestran"

**Síntomas**:
- Espacio vacío donde debería estar el video

**Soluciones**:
1. Usa URLs de **embed** no de **watch**:
   - ❌ `https://www.youtube.com/watch?v=ABC123`
   - ✅ `https://www.youtube.com/embed/ABC123`
2. Verifica tu conexión a internet
3. Comprueba que el video no esté bloqueado por región

### Problema 5: "Error al descargar el ZIP"

**Síntomas**:
- El botón no hace nada
- Error en la consola

**Soluciones**:
1. Verifica que tu navegador permita descargas
2. Intenta con otro navegador (Chrome, Firefox)
3. Limpia la caché del navegador
4. Verifica que tengas espacio en disco

---

## 📊 Especificaciones Técnicas

### Requisitos del Sistema

**Navegador**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Sistema Operativo**:
- Windows 10+
- macOS 10.15+
- Linux (cualquier distribución moderna)

**Espacio en Disco**:
- Generador: ~50 KB
- Sitio generado: ~20-50 KB (dependiendo del contenido)

### Límites y Capacidades

**Tamaño de archivo XML**:
- Máximo recomendado: 500 KB
- Sin límite técnico, pero archivos grandes pueden ser lentos

**Número de elementos**:
- Páginas: Sin límite
- Secciones por página: Sin límite
- Proyectos recomendados: 6-10 por página
- Aficiones recomendadas: 4-8 por página

**Longitud de texto**:
- Títulos: 100 caracteres máximo recomendado
- Párrafos: 500 caracteres máximo recomendado
- Descripciones: 1000 caracteres máximo recomendado

### Salida Generada

**Archivos creados**:
```
sitio-generado/
├── index.html          (2-5 KB)
├── sobre-mi.html       (2-5 KB)
├── aficiones.html      (3-8 KB)
├── proyectos.html      (3-10 KB)
└── css/
    └── estilo.css      (8-12 KB)
```

**Características del código**:
- HTML5 válido
- CSS3 con Grid y Flexbox
- Sin JavaScript en el sitio final (100% estático)
- Optimizado para SEO
- Accesible (WCAG 2.1 AA)

---

## 🎓 Entrega del Proyecto

### Archivos a Entregar

```
📦 Proyecto-Generador-Sitios-Web/
│
├── 📄 generador.html              ← Aplicación principal
├── 📄 sitio-personal.xml          ← Tu sitio (obligatorio)
├── 📄 ejemplo-profesional.xml     ← Sitio de prueba adicional
├── 📄 sitio-personal.xsd          ← Esquema de validación
│
├── 📁 documentacion/
│   ├── 📄 README.md               ← Documentación completa
│   ├── 📄 GUIA-DE-USO.md          ← Esta guía
│   └── 📄 manual-tecnico.pdf      ← Manual técnico (opcional)
│
├── 📁 ejemplos-generados/         ← Sitios ya generados para demo
│   ├── 📁 sitio-john/
│   │   ├── index.html
│   │   ├── sobre-mi.html
│   │   ├── aficiones.html
│   │   ├── proyectos.html
│   │   └── css/estilo.css
│   │
│   └── 📁 sitio-ana/
│       └── (archivos...)
│
└── 📄 LEEME.txt                   ← Instrucciones rápidas
```

### Lista de Verificación

Antes de entregar, verifica:

- [ ] El generador.html funciona correctamente
- [ ] sitio-personal.xml contiene TUS datos
- [ ] El XML está validado con el XSD
- [ ] Se generan todas las páginas correctamente
- [ ] Los estilos se aplican correctamente
- [ ] Los videos (si los hay) funcionan
- [ ] Se puede descargar el sitio en ZIP
- [ ] Incluyes al menos 2 ejemplos de XML (tu sitio + otro)
- [ ] La documentación está completa
- [ ] Incluyes sitios pre-generados como demo

### Demostración en Clase

**Preparación (5 minutos antes)**:
1. Abre el generador.html
2. Ten listos 2-3 archivos XML de prueba
3. Verifica que la conexión a internet funciona (para videos)

**Durante la demo (10-15 minutos)**:
1. Explica la estructura del XML (2 min)
2. Muestra el esquema XSD (1 min)
3. Genera tu sitio personal (3 min)
4. Navega por las páginas generadas (2 min)
5. Genera un segundo sitio de ejemplo (2 min)
6. Descarga el ZIP y muestra el contenido (2 min)
7. Responde preguntas (5 min)

---

## 🌟 Casos de Uso Reales

### Caso 1: Estudiante de Máster
**Necesidad**: Portfolio académico profesional  
**Solución**: Usa sitio-personal.xml como plantilla  
**Tiempo**: 30 minutos para personalizar

### Caso 2: Desarrollador Freelance
**Necesidad**: Sitio web rápido para mostrar proyectos  
**Solución**: Adapta la sección de proyectos  
**Tiempo**: 1 hora para personalizar y añadir contenido

### Caso 3: Diseñador UX/UI
**Necesidad**: Portfolio creativo con identidad visual  
**Solución**: Usa ejemplo-profesional.xml y personaliza colores  
**Tiempo**: 2 horas para crear contenido y personalizar

### Caso 4: Currículum Online
**Necesidad**: CV interactivo  
**Solución**: Enfócate en secciones de formación y experiencia  
**Tiempo**: 45 minutos

---

## 📝 Preguntas Frecuentes (FAQ)

**P: ¿Puedo usar este generador para sitios comerciales?**  
R: Sí, el código generado es tuyo y puedes usarlo libremente.

**P: ¿Necesito instalar algo?**  
R: No, solo necesitas un navegador web moderno.

**P: ¿Funciona sin conexión a internet?**  
R: Sí, excepto para cargar videos de YouTube.

**P: ¿Puedo editar el HTML/CSS generado?**  
R: ¡Por supuesto! El código generado es 100% editable.

**P: ¿Puedo añadir mis propias secciones al XML?**  
R: Sí, pero necesitarás modificar el generador para procesarlas.

**P: ¿El sitio generado funciona en móviles?**  
R: Sí, es completamente responsive.

**P: ¿Puedo usar imágenes locales?**  
R: El generador actual no soporta imágenes, solo iconos emoji y videos de YouTube.

**P: ¿Cómo subo mi sitio a internet?**  
R: Usa servicios como GitHub Pages, Netlify, o Vercel. Son gratuitos y fáciles.

---

## 🎉 ¡Éxito!

Si has llegado hasta aquí, ya sabes todo lo necesario para:
- ✅ Crear tu propio sitio personal desde XML
- ✅ Personalizar colores y contenido
- ✅ Generar múltiples sitios de prueba
- ✅ Validar y corregir errores
- ✅ Entregar un proyecto completo y funcional

**¡Mucha suerte con tu proyecto!** 🚀

---

**Autor**: John Arevalo (uo312232)  
**Contacto**: uo312232@uniovi.es  
**Universidad**: Universidad de Oviedo  
**Máster**: Ingeniería Web - 2025