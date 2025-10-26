# Jay Be Mobiliario - Sitio Web Corporativo

Sitio web profesional para empresa de fabricación y diseño de muebles de melamina personalizados en Lima, Perú.

## Descripción

Sitio web moderno y responsive que presenta los servicios de Jay Be Mobiliario, incluyendo diseño de cocinas, closets, oficinas y más. El sitio destaca por su diseño limpio, animaciones suaves y enfoque en la conversión de visitantes a clientes.

## Estructura del Proyecto

```
Proyecto Web Jesus/
├── assets/
│   ├── css/
│   │   ├── variables.css    # Variables CSS para personalización
│   │   └── styles.css        # Estilos principales del sitio
│   ├── js/
│   │   └── main.js          # JavaScript para interactividad
│   └── images/              # Imágenes del proyecto
├── index.html               # Página principal
└── README.md               # Este archivo
```

## Características

### Diseño y UX
- Diseño responsive compatible con móviles, tablets y desktop
- Animaciones suaves al hacer scroll
- Navegación intuitiva con smooth scroll
- Botón flotante de WhatsApp para contacto directo
- Optimización SEO con meta tags apropiados

### Secciones
1. **Hero Section** - Presentación principal con llamada a la acción
2. **Quiénes Somos** - Información de la empresa y beneficios
3. **Características** - Ventajas competitivas
4. **Servicios** - Catálogo de productos (cocinas, closets, etc.)
5. **Proceso** - Flujo de trabajo paso a paso
6. **Galería** - Proyectos realizados
7. **Contacto** - Formulario y datos de contacto
8. **Footer** - Enlaces y redes sociales

### Tecnologías
- HTML5 semántico
- CSS3 con variables personalizadas
- JavaScript ES6+ (Vanilla JS, sin frameworks)
- CSS Grid y Flexbox para layouts
- Intersection Observer API para animaciones

## Instalación

1. Clona o descarga el proyecto
2. Abre el archivo `index.html` en tu navegador
3. No requiere instalación adicional (sitio estático)

## Personalización

### Cambiar Colores

Edita el archivo `assets/css/variables.css`:

```css
:root {
    --primary: #2c3e50;      /* Color principal */
    --secondary: #e67e22;    /* Color secundario */
    --accent: #3498db;       /* Color de acento */
    /* ... más variables */
}
```

### Modificar Contenido

El contenido principal se encuentra en `index.html`. Cada sección está claramente comentada para facilitar la edición.

### Agregar Imágenes

1. Coloca tus imágenes en la carpeta `assets/images/`
2. Actualiza las referencias en `index.html`
3. Recomendaciones:
   - Formato: WebP o JPG optimizado
   - Tamaño máximo: 500KB por imagen
   - Dimensiones: 1920x1080px para hero, 800x600px para galería

### Configurar WhatsApp

Actualiza el número de teléfono en dos lugares en `index.html`:

```html
<!-- Línea 344 y 405 -->
<a href="https://api.whatsapp.com/send/?phone=51991407865">
```

Cambia `51991407865` por tu número (incluye código de país sin +).

## Optimización

### Rendimiento
- ✓ Archivos CSS y JS externos para mejor caché
- ✓ Variables CSS para reducir repetición
- ✓ Lazy loading de imágenes (implementable)
- ✓ Animaciones optimizadas con CSS
- ✓ Código modular y comentado

### SEO
- ✓ Meta tags descriptivos
- ✓ Open Graph para redes sociales
- ✓ HTML semántico
- ✓ Imágenes con atributos alt
- ✓ URLs amigables (enlaces internos)

## Navegadores Soportados

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)
- Móviles: iOS Safari, Chrome Android

## Próximas Mejoras Sugeridas

1. **Menú Hamburguesa** - Para navegación móvil mejorada
2. **Formulario de Contacto** - Integración con backend o servicio
3. **Galería con Lightbox** - Visualización ampliada de proyectos
4. **Blog/Noticias** - Sección de contenido actualizable
5. **Google Analytics** - Seguimiento de visitantes
6. **Optimización de Imágenes** - Implementar WebP con fallback
7. **PWA** - Convertir a Progressive Web App
8. **Chat en Vivo** - Integración de chat en tiempo real

## Mantenimiento

### Actualizar Contenido
1. Edita `index.html` para cambiar textos
2. Modifica `assets/css/styles.css` para ajustar estilos
3. Actualiza `assets/js/main.js` para nueva funcionalidad

### Backup
Recomendamos hacer backup regular de:
- Todos los archivos del proyecto
- Imágenes originales en alta resolución
- Base de datos (si se agrega en el futuro)

## Contacto y Soporte

Para soporte técnico o consultas sobre el sitio web:
- Email: info@jaybemobiliario.com
- WhatsApp: +51 991 407 865

## Licencia

© 2025 Jay Be Mobiliario. Todos los derechos reservados.

---

**Desarrollado con ❤️ en Lima, Perú**
