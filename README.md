# Generador de Sitios Web Personales desde XML

## 📋 Descripción del Proyecto

Sistema completo para la generación automática de sitios web personales a partir de archivos XML. El proyecto incluye un lenguaje XML personalizado, un generador en JavaScript puro, y plantillas HTML/CSS profesionales.

## 🎯 Características Principales

- **Lenguaje XML Personalizado**: Esquema completo para definir sitios web personales
- **Generación Automática**: Procesamiento del XML y generación de HTML/CSS
- **Validación XSD**: Esquema de validación para garantizar la estructura correcta
- **Interfaz Web Interactiva**: Aplicación web para cargar XML y generar sitios
- **Vista Previa en Tiempo Real**: Visualización inmediata del sitio generado
- **Descarga en ZIP**: Exportación completa del sitio web generado
- **100% JavaScript**: Sin dependencias externas
- **Responsive Design**: Sitios web adaptables a cualquier dispositivo

## 🏗️ Estructura del Proyecto

```
proyecto/
├── generador.html          # Aplicación web del generador
├── sitio-personal.xml      # Ejemplo de archivo XML (tu sitio personal)
├── sitio-personal.xsd      # Esquema de validación XML
├── ejemplos/
│   ├── ejemplo1.xml        # Otros ejemplos de sitios
│   └── ejemplo2.xml
├── documentacion/
│   └── manual-usuario.pdf
└── README.md
```

## 🚀 Uso del Generador

### Opción 1: Interfaz Web

1. Abre `generador.html` en tu navegador web
2. Haz clic en "Seleccionar Archivo XML"
3. Elige tu archivo XML con la estructura del sitio
4. Haz clic en "Generar Sitio Web"
5. Visualiza la vista previa del sitio generado
6. Descarga el sitio completo en formato ZIP

**📸 Imagen de Perfil:**
- El generador incluye automáticamente una **imagen demo (SVG)** en `images/foto-perfil.JPG`
- Esta imagen es un placeholder profesional con gradiente morado
- Para usar tu foto real, simplemente **reemplaza** el archivo `images/foto-perfil.JPG` después de descargar el ZIP
- La imagen demo funciona perfectamente para pruebas y demostraciones

### Opción 2: Línea de Comandos (Node.js)

```bash
# Si decides implementar versión CLI
node generador.js sitio-personal.xml -o output/
```

## 📝 Estructura del XML

### Elementos Principales

#### 1. Metadatos
Define información general del sitio:

```xml
<metadatos>
  <titulo>Título del Sitio</titulo>
  <descripcion>Descripción para SEO</descripcion>
  <autor>Nombre del Autor</autor>
  <email>correo@ejemplo.com</email>
  <codigo-estudiante>uo123456</codigo-estudiante>
  <año>2025</año>
  <idioma>es</idioma>
</metadatos>
```

#### 2. Tema
Personaliza colores y fuentes:

```xml
<tema>
  <colores>
    <primario>#0066cc</primario>
    <secundario>#004c99</secundario>
    <acento>#ffcc00</acento>
    <fondo>#f8f9fa</fondo>
  </colores>
  <fuente>Arial, sans-serif</fuente>
</tema>
```

#### 3. Navegación
Define el menú del sitio:

```xml
<navegacion>
  <item href="index.html" activo="true">Inicio</item>
  <item href="sobre-mi.html">Sobre mí</item>
  <item href="proyectos.html">Proyectos</item>
</navegacion>
```

#### 4. Páginas
Cada página contiene secciones:

```xml
<pagina nombre="index" titulo="Página Principal">
  <seccion tipo="introduccion">
    <titulo>¡Hola! Soy John</titulo>
    <contenido>
      <parrafo>Texto de bienvenida...</parrafo>
    </contenido>
  </seccion>
</pagina>
```

### Tipos de Secciones Soportadas

#### Introducción
```xml
<seccion tipo="introduccion">
  <titulo>Título de la sección</titulo>
  <contenido>
    <parrafo>Texto...</parrafo>
    <lista>
      <item icono="📚">Item 1</item>
      <item icono="💻">Item 2</item>
    </lista>
  </contenido>
</seccion>
```

#### Destacados
```xml
<seccion tipo="destacados">
  <titulo>Destacados</titulo>
  <lista>
    <item icono="🎓">Estudiante de Máster</item>
    <item icono="💼">Desarrollador Web</item>
  </lista>
</seccion>
```

#### Información Personal
```xml
<seccion tipo="informacion-personal">
  <titulo>Datos Personales</titulo>
  <datos-personales>
    <dato etiqueta="Nombre">John</dato>
    <dato etiqueta="Email" tipo="email">correo@ejemplo.com</dato>
    <dato etiqueta="Universidad">Universidad de Oviedo</dato>
  </datos-personales>
</seccion>
```

#### Formación Académica
```xml
<seccion tipo="formacion">
  <titulo>Formación</titulo>
  <estudio>
    <nombre>Máster en Ingeniería Web</nombre>
    <institucion>Universidad de Oviedo</institucion>
    <estado>En curso (2025)</estado>
    <descripcion>Especialización en tecnologías web...</descripcion>
  </estudio>
</seccion>
```

#### Aficiones
```xml
<seccion tipo="aficiones">
  <titulo>Mis Aficiones</titulo>
  <aficion icono="🏔️">
    <nombre>Senderismo</nombre>
    <descripcion>Me encanta la naturaleza...</descripcion>
    <detalle etiqueta="Rutas favoritas">Picos de Europa, Pirineos</detalle>
    <video>
      <titulo>Mi ruta favorita</titulo>
      <url>https://www.youtube.com/embed/VIDEO_ID</url>
      <descripcion>Descripción del video</descripcion>
    </video>
  </aficion>
</seccion>
```

#### Proyectos
```xml
<seccion tipo="proyectos">
  <titulo>Portfolio</titulo>
  <proyecto>
    <nombre>Blog Personal</nombre>
    <tecnologias>HTML5, CSS3, JavaScript</tecnologias>
    <descripcion>Un blog responsive...</descripcion>
    <caracteristicas>
      <item>Diseño responsive</item>
      <item>HTML semántico</item>
      <item>Optimizado para SEO</item>
    </caracteristicas>
    <estado>Terminado</estado>
  </proyecto>
</seccion>
```

## 🎨 Personalización de Estilos

El generador crea automáticamente un archivo `estilo.css` basado en el tema definido en el XML. Los colores se aplican consistentemente a través de todo el sitio.

### Elementos Estilizados Automáticamente:

- **Header**: Gradiente con colores primario y secundario
- **Navegación**: Fondo secundario, hover con color de acento
- **Secciones**: Fondo personalizado con borde del color primario
- **Enlaces**: Color primario con hover al color secundario
- **Destacados**: Borde izquierdo del color primario
- **Proyectos**: Borde izquierdo morado
- **Aficiones**: Borde izquierdo amarillo

## 🔧 Tecnologías Utilizadas

### Lenguajes
- **JavaScript ES6+**: Lógica del generador
- **HTML5**: Estructura de las páginas generadas
- **CSS3**: Estilos con Grid y Flexbox

### APIs del Navegador
- **DOMParser**: Para parsear el XML
- **FileReader**: Para leer archivos locales
- **Blob/URL**: Para descargas
- **TextEncoder**: Para codificación de archivos

### Sin Dependencias Externas
El proyecto funciona 100% con tecnologías web nativas, sin necesidad de frameworks o librerías externas.

## 📐 Validación XML

El archivo `sitio-personal.xsd` contiene el esquema de validación XML Schema Definition que define:

- Estructura obligatoria de elementos
- Tipos de datos (email, color hexadecimal, URLs)
- Atributos requeridos y opcionales
- Cardinalidad de elementos

### Validar tu XML

Puedes validar tu XML usando herramientas online o editores como:
- Visual Studio Code con extensión XML
- XMLSpy
- Validadores online como xmlvalidation.com

## 🌟 Características del Sitio Generado

### Accesibilidad
- HTML semántico
- Atributos ARIA
- Navegación por teclado
- Contraste de colores adecuado

### SEO
- Meta tags personalizados
- Títulos descriptivos
- Estructura semántica
- URLs limpias

### Responsive
- CSS Grid para layout
- Media queries para móviles, tablets y desktop
- Imágenes y videos adaptables
- Fuentes escalables

### Performance
- CSS optimizado
- Sin JavaScript en el sitio generado (estático)
- Carga rápida
- Mínimo uso de recursos

## 📱 Compatibilidad

### Navegadores Soportados
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Dispositivos
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎓 Casos de Uso

### 1. Sitio Personal de Estudiante
Ideal para presentar tu perfil académico, proyectos y contacto.

### 2. Portfolio Profesional
Muestra tus habilidades, experiencia y trabajos realizados.

### 3. CV Online
Curriculum vitae interactivo y moderno.

### 4. Blog Personal
Sitio web simple para compartir tus intereses y pensamientos.

## 📋 Ejemplos Incluidos

### ejemplo1.xml - Sitio de Estudiante
Tu sitio personal con:
- Información académica
- Proyectos realizados
- Aficiones y hobbies
- Datos de contacto

### ejemplo2.xml - Portfolio Profesional
```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitio-personal>
  <metadatos>
    <titulo>María García - Desarrolladora Frontend</titulo>
    <descripcion>Portfolio profesional de María García</descripcion>
    <autor>María García</autor>
    <email>maria@ejemplo.com</email>
    <codigo-estudiante>uo654321</codigo-estudiante>
    <año>2025</año>
    <idioma>es</idioma>
  </metadatos>
  <!-- ... más contenido ... -->
</sitio-personal>
```

## 🐛 Solución de Problemas

### El XML no se carga
- Verifica que el archivo tenga extensión `.xml`
- Asegúrate de que está bien formado (etiquetas cerradas)
- Comprueba la codificación UTF-8

### El sitio no se genera correctamente
- Valida tu XML con el esquema XSD
- Revisa la consola del navegador para errores
- Asegúrate de tener todas las etiquetas obligatorias

### Los colores no se aplican
- Verifica que los colores estén en formato hexadecimal (#RRGGBB)
- Comprueba que la sección `<tema>` esté completa

### Los videos no se muestran
- Usa URLs de embed de YouTube (youtube.com/embed/VIDEO_ID)
- Verifica que la URL sea válida
- Asegúrate de tener conexión a internet

## 🔜 Futuras Mejoras

- [ ] Soporte para más tipos de secciones (galería de imágenes, testimonios)
- [ ] Temas predefinidos (claro, oscuro, colorido)
- [ ] Exportación a diferentes frameworks (React, Vue)
- [ ] Editor visual de XML
- [ ] Generación de sitemap.xml y robots.txt
- [ ] Integración con Git Pages para deployment
- [ ] Versión TypeScript con tipos
- [ ] CLI para generación por línea de comandos
- [ ] Soporte para múltiples idiomas (i18n)

## 📞 Contacto y Soporte

**Autor**: John Arevalo  
**Email**: uo312232@uniovi.es  
**Universidad**: Universidad de Oviedo  
**Máster**: Ingeniería Web (2025)

## 📄 Licencia

Este proyecto fue creado como parte del Máster en Ingeniería Web de la Universidad de Oviedo.

---

## 🎉 ¡Empieza Ahora!

1. Descarga los archivos del proyecto
2. Abre `generador.html` en tu navegador
3. Carga `sitio-personal.xml` como ejemplo
4. Haz clic en "Generar Sitio Web"
5. Personaliza el XML con tu información
6. ¡Disfruta de tu nuevo sitio web!

---

**Versión**: 1.0.0  
**Última actualización**: Septiembre 2025