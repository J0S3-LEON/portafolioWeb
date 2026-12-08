# Portafolio Web · José León Cárdenas

Portafolio personal de una sola página hecho con **HTML, CSS y JavaScript** puro, sin frameworks. Es el proyecto final del curso de Desarrollo Web.

## Vista previa

| Inicio | Habilidades |
|---|---|
| ![Nombre y contacto](capturas/1_profile_name.png) | ![Habilidades](capturas/4_skills.png) |

| Proyectos | Recomendaciones |
|---|---|
| ![Proyectos](capturas/5_projects.png) | ![Recomendaciones](capturas/6_recommendations.png) |

Las demás capturas están en la carpeta [`capturas/`](capturas/).

## Secciones

- **Barra de navegación** fija, con nombre, datos de contacto y enlaces a cada sección.
- **Sobre mí**: foto de perfil y presentación.
- **Habilidades**: HTML, CSS, JavaScript, React, Node.js y Java, con los años de experiencia.
- **Proyectos**: tarjetas con una descripción de cada proyecto.
- **Recomendaciones**: testimonios y un formulario para dejar uno nuevo.
- **Botón de inicio** flotante para volver arriba.

## Funcionalidades en JavaScript

- Agregar una recomendación nueva con nombre opcional.
- Ventana emergente de confirmación al enviarla, que se cierra con **Ok** o con la tecla **Escape**.
- Las recomendaciones se guardan con `localStorage` y siguen ahí al recargar la página.
- El texto ingresado se inserta como texto plano (`createTextNode`) para que no se interprete como HTML.

## Tecnologías

- HTML5 semántico (`nav`, `main`, `section`, `footer`)
- CSS3 con variables, Flexbox y diseño responsive
- JavaScript (DOM y `localStorage`)
- Fuente [Inter](https://fonts.google.com/specimen/Inter) de Google Fonts

## Estructura

```
├── proyecto/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── html_finalprojimages/   # Imágenes e iconos
├── capturas/                   # Capturas de pantalla
└── README.md
```

## Cómo verlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/J0S3-LEON/portafolioWeb.git
   ```
2. Abre `proyecto/index.html` en el navegador.

No necesita instalación ni servidor.

## Autor

**José León Cárdenas**: [@J0S3-LEON](https://github.com/J0S3-LEON)
