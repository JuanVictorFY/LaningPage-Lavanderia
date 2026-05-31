# Jireh — Landing Page Lavandería

Landing page profesional para **Jireh**, servicio de lavandería y limpieza en seco a domicilio.

## Stack tecnológico

- **React 19** con Vite 5
- **Tailwind CSS v4** — sistema de diseño utility-first
- **Framer Motion 11** — animaciones e interacciones fluidas
- **Lucide React** — iconografía consistente

## Inicio rápido

```bash
npm install
npm run dev
```

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo en localhost:5173 |
| `npm run build` | Build optimizado de producción |
| `npm run preview` | Vista previa del build de producción |

## Estructura del proyecto

```
src/
  components/
    Navbar.jsx          # Barra de navegación fija con detección de sección activa
    HeroSection.jsx     # Sección principal con parallax y palabras rotativas
    AboutSection.jsx    # Historia y valores de la empresa
    ServicesSection.jsx # Tarjetas de servicios ofrecidos
    FeaturesSection.jsx # Beneficios y características clave
    ProcessSection.jsx  # Pasos del proceso de lavandería
    TestimonialsSection.jsx # Carrusel de testimonios
    BlogSection.jsx     # Últimas publicaciones del blog
    Footer.jsx          # Pie de página con newsletter y contacto
  hooks/
    useScrollAnimation.js # Hook para animaciones de aparición
  App.jsx               # Componente raíz
  main.jsx              # Punto de entrada de la aplicación
  index.css             # Estilos globales y variables CSS
```

## Licencia

MIT © 2025 Jireh Lavandería. Todos los derechos reservados.
