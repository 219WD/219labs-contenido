# 🚀 Landing Page - Crecimiento Digital

Landing page de alta conversión desarrollada con React, diseñada específicamente para servicios de marketing digital y crecimiento empresarial.

## ✨ Características

- ⚡ **React 18** con Vite para desarrollo ultrarrápido
- 🎨 **CSS Nativo** - Sin dependencias de frameworks CSS
- 🎭 **Animaciones GSAP** - Interacciones fluidas y profesionales
- 📱 **100% Responsive** - Optimizada para desktop y mobile
- 🎯 **Alta Conversión** - Diseño enfocado en generar clientes
- 🔧 **Custom Hooks** - Lógica reutilizable y organizada
- 📁 **Estructura Profesional** - Código limpio y mantenible

## 🎨 Diseño

### Paleta de Colores
- **Primario:** #0A0E27 (Azul oscuro profesional)
- **Secundario:** #FF6B35 (Naranja vibrante)
- **Acento:** #F7931E (Naranja cálido)
- **Éxito:** #2DD4BF (Turquesa)

### Tipografía
- **Display:** Playfair Display (Títulos elegantes)
- **Body:** Manrope (Lectura óptima)

## 📂 Estructura del Proyecto

```
landing-digital-growth/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Hero.jsx
│   │   ├── Benefits.jsx
│   │   ├── Process.jsx
│   │   ├── Testimonials.jsx
│   │   ├── CTASection.jsx
│   │   ├── Pricing.jsx
│   │   ├── FAQ.jsx
│   │   ├── FinalCTA.jsx
│   │   └── Footer.jsx
│   ├── pages/             # Páginas de la aplicación
│   │   └── HomeScreen.jsx
│   ├── hooks/             # Custom Hooks
│   │   ├── useAnimations.js
│   │   └── useSmoothScroll.js
│   ├── App.jsx            # Configuración de rutas
│   ├── main.jsx          # Punto de entrada
│   └── index.css         # Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en desarrollo
```bash
npm run dev
```

### 3. Construir para producción
```bash
npm run build
```

### 4. Previsualizar build
```bash
npm run preview
```

## 🎯 Secciones de la Landing

1. **Hero** - Mensaje principal y propuesta de valor
2. **Benefits** - Beneficios del servicio
3. **Process** - Metodología paso a paso
4. **Testimonials** - Prueba social
5. **CTA Intermedia** - Llamado a la acción estratégico
6. **Pricing** - Planes y precios
7. **FAQ** - Preguntas frecuentes (anti-objeciones)
8. **Final CTA** - Cierre de conversión
9. **Footer** - Información de contacto

## 🎨 Componentes Principales

### Hero
- Animaciones de entrada escalonadas
- CTA principal destacado
- Prueba social inmediata

### Benefits
- Grid responsivo
- Animaciones en scroll
- Iconos Font Awesome

### Process
- Timeline vertical visual
- Pasos numerados
- Hover effects interactivos

### Pricing
- 3 niveles de planes
- Plan recomendado destacado
- CTAs individuales

### FAQ
- Acordeón interactivo
- Diseño limpio
- Respuestas directas

## 🔧 Personalización

### Cambiar Colores
Edita las variables CSS en `src/index.css`:

```css
:root {
  --color-primary: #0A0E27;
  --color-secondary: #FF6B35;
  --color-accent: #F7931E;
  /* ... más colores */
}
```

### Modificar Contenido
Cada componente tiene su contenido hardcodeado. Para cambiarlo:

1. Abre el componente correspondiente (ej: `src/components/Hero.jsx`)
2. Modifica el texto directamente en el JSX
3. Los estilos están en archivos `.css` correspondientes

### Agregar Nuevas Secciones
1. Crea el componente en `src/components/`
2. Crea su archivo CSS
3. Importa y usa en `src/pages/HomeScreen.jsx`

## 📱 Responsive Design

Todos los componentes son completamente responsivos con breakpoints en:
- **Desktop:** > 768px
- **Mobile:** ≤ 768px

## 🎭 Animaciones

Las animaciones utilizan GSAP con:
- Scroll triggers
- Stagger effects
- Fade in/out
- Transform animations

Custom hooks disponibles:
- `useScrollAnimation()` - Anima elementos al hacer scroll
- `useStaggerAnimation()` - Anima múltiples elementos con delay
- `useFadeInAnimation()` - Simple fade in
- `useSmoothScroll()` - Scroll suave entre secciones

## 🌐 Fuentes Externas

- **Google Fonts:** Playfair Display, Manrope
- **Font Awesome:** Iconos v6.5.1

## 📝 Notas de Desarrollo

- Todos los componentes usan formato **RAFCE** (React Arrow Function Component Export)
- CSS Nativo sin preprocessadores
- Sin dependencias de UI libraries
- Código limpio y comentado
- Optimizado para SEO

## 🔗 Enlaces de CTA

Actualmente los CTAs apuntan a:
- `#contacto` - Para scroll interno
- Link de Calendly (editable en FinalCTA.jsx)

Para cambiar los enlaces:
1. Busca los componentes con CTAs (Hero, CTASection, FinalCTA)
2. Modifica el atributo `href` de los enlaces

## 📈 Optimización para Conversión

- Headlines persuasivos
- CTAs repetidos estratégicamente
- Prueba social en múltiples puntos
- Anti-objeciones (FAQ)
- Urgencia y escasez sutiles
- Testimonios reales
- Beneficios orientados al cliente

## 🎓 Para Desarrolladores

Este proyecto está optimizado para:
- Fácil mantenimiento
- Escalabilidad
- Reutilización de componentes
- Performance óptimo
- SEO friendly

## 📄 Licencia

Proyecto de demostración - Uso libre

---

**Desarrollado con ❤️ para máxima conversión**
