# Portafolio personal — GAMM95

Portafolio web personal para presentar proyectos, habilidades y trayectoria, con un formulario para recibir mensajes.

**Sitio:** [gamm95.github.io/gamm-portfolio](https://gamm95.github.io/gamm-portfolio)  
**Repositorio:** [github.com/GAMM95/gamm-portfolio](https://github.com/GAMM95/gamm-portfolio)

## Tecnologías

- React 19 y JavaScript
- Tailwind CSS 3 y CSS
- EmailJS para el formulario de contacto
- React Toastify para las notificaciones
- AOS para las animaciones al desplazarse
- Lucide React, React Icons y Swiper

## Funciones

- Diseño adaptable a móviles y escritorio
- Secciones de presentación, habilidades, proyectos, formación y contacto
- Tema claro y oscuro, con preferencia guardada en el navegador
- Proyectos agrupados por categoría y galería de imágenes
- Formulario con validación y envío de mensajes mediante EmailJS
- Navegación entre secciones y animaciones de entrada

## Requisitos

- Node.js y npm
- Una conexión a internet para instalar las dependencias

## Instalación y uso

```bash
git clone https://github.com/GAMM95/gamm-portfolio.git
cd gamm-portfolio
npm install
npm start
```

La aplicación se abrirá en `http://localhost:3000`. Para generar una versión de producción:

```bash
npm run build
```

El proyecto también incluye `npm run deploy` para publicar la carpeta `build` con GitHub Pages.

## Estructura

```text
gamm-portfolio/
├── public/                 # HTML base e iconos públicos
├── src/
│   ├── assets/             # Imágenes, iconos, documentos y recursos
│   ├── components/         # Componentes compartidos
│   ├── pages/              # Secciones del portafolio
│   ├── App.jsx             # Composición principal
│   └── index.css           # Estilos globales
├── tailwind.config.js      # Configuración de Tailwind CSS
└── package.json            # Dependencias y comandos
```

## Formulario de contacto

El formulario usa EmailJS desde el navegador para enviar el mensaje y una respuesta automática. Para que funcione, las credenciales y plantillas configuradas en `src/pages/contact/Contact.jsx` deben corresponder a una cuenta activa de EmailJS.

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta [`LICENSE`](./LICENSE).
