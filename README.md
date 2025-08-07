# Portfolio Web - Universidad Mariano Gálvez

Portfolio web desarrollado como proyecto académico para la Universidad Mariano Gálvez. Página web responsiva creada con HTML, CSS y JavaScript básico.

## Características

- Diseño responsivo que se adapta a diferentes dispositivos
- Navegación con scroll suave entre secciones
- Interactividad básica con JavaScript
- Información sobre la Universidad Mariano Gálvez
- Estructura semántica HTML5
- Código JavaScript básico y fácil de entender

## Estructura del Proyecto

```
TareaS3_DesarrolloWeb/
├── index.html          # Archivo HTML principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript básica
└── README.md           # Documentación del proyecto
```

## Tecnologías Utilizadas

- HTML5: Estructura semántica
- CSS3: Estilos y diseño responsivo
- JavaScript: Interactividad básica (sin funciones avanzadas)

## Funcionalidades

### HTML
- Etiquetas semánticas (header, main, section, footer)
- Estructura organizada y clara
- Contenido sobre la Universidad Mariano Gálvez
- Enlaces de navegación con IDs

### CSS
- Archivo CSS separado
- Estilos de color, tipografía y espaciado
- Diseño responsivo
- Selectores de clase e ID
- Efectos visuales modernos

### JavaScript
- Archivo JavaScript separado
- Código básico sin funciones avanzadas
- Interacciones con alert()
- Scroll suave entre secciones
- Variables con var en lugar de const
- Bucles for en lugar de forEach

## Instalación y Uso

### Opción 1: Live Server
1. Instala la extensión "Live Server" en VS Code
2. Abre el archivo `index.html`
3. Haz clic derecho y selecciona "Open with Live Server"

### Opción 2: Navegador Directo
1. Abre el archivo `index.html` directamente en tu navegador

## Interactividad

- Botón "Ver mis proyectos": Muestra información de la universidad
- Botón "Enviar mensaje": Muestra información de contacto
- Navegación: Scroll suave entre secciones usando JavaScript básico

## Navegación Suave

La navegación funciona mediante:

1. **Enlaces HTML** con href="#seccion"
2. **Secciones con IDs** correspondientes
3. **JavaScript básico** que intercepta los clics
4. **scrollIntoView()** para el efecto suave

### Código de navegación:
```javascript
// Obtener enlaces de navegación
var enlaces = document.querySelectorAll('.nav-menu a');

// Agregar evento a cada enlace
for (var i = 0; i < enlaces.length; i++) {
    enlaces[i].onclick = function(e) {
        e.preventDefault();
        var destino = this.getAttribute('href');
        var seccion = document.querySelector(destino);
        seccion.scrollIntoView({behavior: 'smooth'});
    };
}
```

## Diseño Responsivo

La página se adapta automáticamente a:
- Dispositivos móviles
- Tablets
- Pantallas de escritorio

## Características de Diseño

- Paleta de colores moderna
- Tipografía clara y legible
- Efectos de glassmorphism
- Diseño minimalista
- Enfoque en la funcionalidad

## Notas del Proyecto

Este proyecto demuestra:
- Uso correcto de HTML semántico
- CSS para diseño responsivo
- JavaScript básico para interactividad
- Buenas prácticas de desarrollo web
- Código accesible para principiantes

## Personalización

Puedes modificar:
- Colores en `styles.css`
- Contenido en `index.html`
- Funcionalidad en `script.js`

Desarrollado como tarea académica para la Universidad Mariano Gálvez usando JavaScript básico. 