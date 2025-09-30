# 📸 Guía de Trabajo con Imágenes

## Imagen de Perfil Demo Incluida

El generador crea automáticamente una **imagen demo profesional** para que tu sitio se vea completo desde el primer momento.

### ✨ Características de la Imagen Demo

- **Formato**: SVG (Scalable Vector Graphics)
- **Tamaño**: 300x300 píxeles
- **Diseño**: 
  - Fondo con gradiente morado/azul (#667eea → #764ba2)
  - Icono de persona estilizado en blanco
  - Texto "FOTO DE PERFIL"
  - Subtexto "Reemplazar con tu fotografía"
- **Ventajas**:
  - ✅ Se ve profesional
  - ✅ Carga instantánea (vectorial)
  - ✅ Funciona en todos los navegadores
  - ✅ Perfecta para demostraciones

---

## 🔄 Cómo Reemplazar con Tu Foto Real

### Opción 1: Reemplazo Simple (Recomendado)

1. **Descarga el ZIP** generado por el sistema
2. **Extrae** todos los archivos
3. Navega a la carpeta `images/`
4. **Elimina** el archivo `foto-perfil.JPG` (la imagen demo)
5. **Copia** tu foto con el nombre **exacto**: `foto-perfil.JPG`
6. Abre `index.html` en tu navegador - ¡listo!

### Opción 2: Usar Otro Nombre de Archivo

Si prefieres otro nombre para tu imagen:

1. Coloca tu imagen en `images/` con el nombre que prefieras (ejemplo: `mi-foto.png`)
2. Edita el archivo XML antes de generar:
```xml
<foto-perfil>
  <ruta>images/mi-foto.png</ruta>
  <alt>Tu descripción</alt>
  <ancho>300</ancho>
  <alto>300</alto>
  <pie>Tu nombre</pie>
</foto-perfil>
```
3. Genera nuevamente el sitio

---

## 📏 Especificaciones Recomendadas

### Tamaño de la Imagen

**Óptimo**: 300x300 píxeles (cuadrada)

**Alternativas aceptables**:
- 400x400 px (alta calidad)
- 250x250 px (más ligera)
- 500x500 px (máxima calidad)

⚠️ **Importante**: Usa imágenes **cuadradas** para que se vean bien con el borde circular.

### Formatos Soportados

- ✅ **JPG/JPEG** - Recomendado (buen balance calidad/tamaño)
- ✅ **PNG** - Si necesitas transparencia o máxima calidad
- ✅ **WEBP** - Formato moderno, menor tamaño
- ✅ **SVG** - Vectorial, perfecto si tienes un avatar ilustrado
- ❌ **GIF** - No recomendado para fotos de perfil

### Peso del Archivo

- **Ideal**: 50-150 KB
- **Máximo recomendado**: 500 KB
- **Evitar**: Imágenes de más de 1 MB

### Calidad y Optimización

**Herramientas para optimizar tu imagen:**
- [TinyPNG](https://tinypng.com/) - Reduce peso sin perder calidad
- [Squoosh](https://squoosh.app/) - Optimizador de Google
- [ImageOptim](https://imageoptim.com/) - App para Mac
- Photoshop: Exportar como "Save for Web"

---

## 🎨 Consejos para una Buena Foto de Perfil

### Composición
- ✅ **Fondo simple** o desenfocado
- ✅ **Buena iluminación** (luz natural frontal)
- ✅ **Rostro centrado** ocupando 60-70% de la imagen
- ✅ **Expresión natural** y profesional
- ❌ Evita fondos muy ocupados
- ❌ Evita fotos muy oscuras o con flash directo

### Estilo Profesional
- **Para academia/trabajo**: Foto de rostro formal
- **Para portfolio creativo**: Más relajada, puede ser artística
- **Para sitio personal**: Lo que mejor te represente

### Edición Básica
1. **Recorta** a formato cuadrado
2. **Ajusta** brillo y contraste si es necesario
3. **Redimensiona** a 300x300 o 400x400 píxeles
4. **Exporta** en JPG calidad 85-90%

---

## 🛠️ Herramientas para Crear/Editar Imágenes

### Online (Gratis)
- **Canva**: Crea avatares profesionales
- **Photopea**: Editor tipo Photoshop online
- **Remove.bg**: Elimina fondos automáticamente
- **Pixlr**: Editor de imágenes online

### Aplicaciones de Escritorio
- **GIMP** (Gratis): Editor completo tipo Photoshop
- **Paint.NET** (Windows, Gratis): Simple y efectivo
- **Photoshop**: Profesional (de pago)
- **Affinity Photo**: Alternativa económica a Photoshop

### Móvil
- **Snapseed**: Editor completo y gratuito
- **Adobe Lightroom Mobile**: Edición profesional
- **VSCO**: Filtros y ajustes artísticos

---

## 📋 Checklist Antes de Publicar

Antes de subir tu sitio a internet, verifica:

- [ ] La imagen es cuadrada (mismo ancho y alto)
- [ ] El tamaño es razonable (300-500 px por lado)
- [ ] El peso del archivo es menor a 500 KB
- [ ] La imagen se ve bien en el navegador
- [ ] El formato es JPG, PNG o WEBP
- [ ] El nombre del archivo coincide con el XML
- [ ] La ruta en el HTML es correcta
- [ ] La imagen carga rápido
- [ ] Se ve bien en móvil y desktop

---

## 🚀 Casos de Uso Especiales

### 1. Sin Foto de Perfil

Si no quieres incluir foto, puedes:

**Opción A**: Mantén la imagen demo (se ve profesional)

**Opción B**: Elimina el elemento del XML:
```xml
<!-- Comentar o eliminar -->
<!--
<foto-perfil>
  ...
</foto-perfil>
-->
```

**Opción C**: Usa un avatar ilustrado o logo personal

### 2. Múltiples Fotos en Diferentes Páginas

Actualmente el generador solo soporta una foto en la página de inicio, pero puedes:

1. Añadir más elementos `<foto-perfil>` en otras secciones del XML
2. Modificar manualmente el HTML generado
3. Añadir imágenes adicionales en la carpeta `images/`

### 3. Usar un Avatar en Lugar de Foto Real

Si prefieres un avatar ilustrado:
- Crea o descarga un avatar (sitios como avataaars.com)
- Exporta como PNG con fondo transparente
- Usa 400x400 px para mejor calidad
- El CSS aplicará automáticamente el borde circular

---

## 🎯 Ejemplos de Buenos Avatares

### Avatar Profesional
```
- Fondo: Color sólido o gradiente suave
- Persona: De hombros hacia arriba
- Ropa: Formal o semi-formal
- Expresión: Sonrisa ligera, mirada a cámara
```

### Avatar Creativo
```
- Puede ser ilustrado o estilizado
- Colores vibrantes
- Estilo único que refleje personalidad
- Puede ser más artístico
```

### Avatar Minimalista
```
- Fondo blanco o color muy claro
- Foto simple, limpia
- Sin elementos distractores
- Enfoque en el rostro
```

---

## 📞 Solución de Problemas

### La imagen no se muestra

**Causas comunes:**
1. **Nombre incorrecto**: Verifica que sea exactamente `foto-perfil.JPG`
2. **Ruta incorrecta**: Debe estar en `images/foto-perfil.JPG`
3. **Mayúsculas/minúsculas**: En algunos servidores importa
4. **Archivo corrupto**: Intenta abrir la imagen directamente

**Solución:**
```bash
# Estructura correcta:
sitio-web/
├── index.html
├── css/estilo.css
└── images/
    └── foto-perfil.JPG  ← Aquí debe estar
```

### La imagen se ve pixelada

**Causa**: Imagen demasiado pequeña

**Solución**: Usa una imagen de al menos 300x300 px

### La imagen tarda mucho en cargar

**Causa**: Archivo muy pesado

**Solución**: 
1. Optimiza con TinyPNG o Squoosh
2. Reduce dimensiones si es mayor a 500x500 px
3. Convierte a formato WEBP

### La imagen no es circular

**Causa**: El CSS no se aplicó correctamente

**Solución**: Verifica que `estilo.css` esté en la carpeta `css/`

---

## 🌟 Mejores Prácticas

1. **Mantén consistencia**: Usa el mismo estilo de imagen en todos tus sitios profesionales
2. **Actualiza periódicamente**: Cambia tu foto cada 1-2 años
3. **Respaldo**: Guarda el original en alta calidad
4. **Derechos**: Usa solo fotos tuyas o con permiso
5. **Profesionalismo**: Evita fotos muy casuales para sitios profesionales

---

## ✅ Resumen Rápido

1. **Demo incluida**: El sitio viene con imagen placeholder profesional
2. **Fácil reemplazo**: Solo sustituye el archivo en `images/`
3. **Tamaño ideal**: 300x300 píxeles, cuadrada
4. **Formato**: JPG o PNG
5. **Peso**: Menos de 500 KB
6. **Optimiza**: Usa TinyPNG antes de publicar

---

**¿Necesitas más ayuda?**  
Consulta el README.md principal o la GUIA-DE-USO