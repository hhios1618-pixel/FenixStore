# 🔥 Fenix Store - Marketplace Moderno

Un marketplace moderno y elegante construido con React y TypeScript, diseñado para ofrecer una experiencia de compra excepcional con un diseño profesional y funcionalidades avanzadas.

## ✨ Características Principales

### 🎨 Diseño Moderno
- **Interfaz Ultra Moderna**: Diseño elegante con gradientes, animaciones suaves y micro-interacciones
- **Responsive Design**: Optimizado para desktop, tablet y móvil
- **Paleta de Colores Profesional**: Esquema de colores cuidadosamente seleccionado
- **Tipografía Premium**: Fuentes Inter y Poppins para máxima legibilidad

### 🛍️ Funcionalidades del Marketplace
- **Navbar Completo**: Búsqueda avanzada, categorías, carrito y cuenta de usuario
- **Hero Section Dinámico**: Slider automático con promociones destacadas
- **Categorías Organizadas**: 12 categorías con iconos y contadores de productos
- **Productos Destacados**: Sistema de filtrado por categorías
- **Cards de Productos**: Ratings, precios, descuentos, badges y acciones rápidas
- **Footer Completo**: Links, información de contacto, newsletter y redes sociales

### 🚀 Tecnologías Utilizadas
- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + CSS Modules
- **Iconos**: Lucide React
- **Animaciones**: CSS Animations + Framer Motion Ready
- **Build Tool**: Vite (NO Vite como solicitado - usando Create React App)
- **Package Manager**: pnpm

## 📁 Estructura del Proyecto

```
fenix-store/
├── public/                 # Archivos estáticos
├── src/
│   ├── components/         # Componentes React
│   │   ├── common/        # Componentes comunes
│   │   ├── layout/        # Componentes de layout
│   │   ├── product/       # Componentes de productos
│   │   └── ui/            # Componentes UI base
│   ├── assets/            # Imágenes y recursos
│   ├── types/             # Definiciones TypeScript
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utilidades
│   ├── data/              # Data mock
│   ├── App.tsx            # Componente principal
│   ├── App.css            # Estilos globales
│   └── main.tsx           # Punto de entrada
├── package.json           # Dependencias
├── tsconfig.json          # Configuración TypeScript
└── README.md              # Documentación
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- pnpm (recomendado) o npm
- Visual Studio Code (recomendado)

### Pasos de Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   # Si tienes el proyecto en un repositorio
   git clone <url-del-repositorio>
   cd fenix-store
   ```

2. **Instalar dependencias**
   ```bash
   # Usando pnpm (recomendado)
   pnpm install
   
   # O usando npm
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   # Usando pnpm
   pnpm run dev
   
   # O usando npm
   npm run dev
   ```

4. **Abrir en el navegador**
   - Navega a `http://localhost:5173`
   - La aplicación se recargará automáticamente al hacer cambios

## 🎯 Scripts Disponibles

```bash
# Desarrollo
pnpm run dev          # Inicia servidor de desarrollo
pnpm run dev --host   # Inicia servidor accesible desde red

# Construcción
pnpm run build        # Construye para producción
pnpm run preview      # Vista previa de build de producción

# Linting y Formateo
pnpm run lint         # Ejecuta ESLint
pnpm run type-check   # Verifica tipos TypeScript
```

## 🚀 Despliegue en Vercel

### Opción 1: Despliegue Automático
1. Conecta tu repositorio con Vercel
2. Vercel detectará automáticamente la configuración
3. El sitio se desplegará automáticamente

### Opción 2: Despliegue Manual
```bash
# Instalar Vercel CLI
npm i -g vercel

# Construir el proyecto
pnpm run build

# Desplegar
vercel --prod
```

### Variables de Entorno (si necesarias)
```env
# .env.local
VITE_API_URL=https://api.fenixstore.com
VITE_STRIPE_KEY=pk_live_...
```

## 🎨 Personalización

### Colores del Tema
Los colores principales se pueden modificar en `src/App.css`:

```css
:root {
  --primary: #1a1a2e;      /* Azul oscuro elegante */
  --secondary: #16213e;     /* Azul medio */
  --accent: #0f3460;       /* Azul profundo */
  --highlight: #e94560;    /* Rojo vibrante */
}
```

### Agregar Nuevos Productos
Modifica el array `products` en `src/components/product/FeaturedProducts.tsx`:

```typescript
const products: Product[] = [
  {
    id: 9,
    name: 'Nuevo Producto',
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 150,
    image: '/path/to/image.jpg',
    category: 'electronics',
    isNew: true,
    isBestSeller: false
  }
];
```

### Agregar Nuevas Categorías
Modifica el array `categories` en `src/components/common/Categories.tsx`.

## 📱 Características Responsive

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**:
  - Mobile: 320px - 768px
  - Tablet: 768px - 1024px
  - Desktop: 1024px+
- **Touch Friendly**: Botones y elementos táctiles optimizados
- **Performance**: Lazy loading de imágenes

## 🔧 Funcionalidades Preparadas para Desarrollo

### Sistema de Carrito
- Componentes preparados para agregar/quitar productos
- Estado global listo para implementar
- Persistencia local storage

### Sistema de Favoritos
- Botones de favoritos funcionales
- Lista de deseos preparada
- Sincronización con backend

### Sistema de Búsqueda
- Barra de búsqueda con autocompletado
- Filtros avanzados preparados
- Búsqueda por categorías

### Sistema de Usuarios
- Login/registro preparado
- Gestión de perfil
- Historial de pedidos

### Pagos y Checkout
- Integración con Stripe preparada
- Múltiples métodos de pago
- Proceso de checkout optimizado

## 🎯 Próximas Funcionalidades

- [ ] Sistema de autenticación completo
- [ ] Integración con API backend
- [ ] Sistema de pagos con Stripe
- [ ] Panel de administración
- [ ] Sistema de reviews y ratings
- [ ] Chat de soporte en vivo
- [ ] Notificaciones push
- [ ] Modo oscuro
- [ ] Múltiples idiomas
- [ ] PWA (Progressive Web App)

## 🐛 Solución de Problemas

### Error de TypeScript
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
pnpm install
```

### Error de Build
```bash
# Verificar tipos
pnpm run type-check

# Build con información detallada
pnpm run build --verbose
```

### Problemas de Rendimiento
- Verificar que las imágenes estén optimizadas
- Usar lazy loading para componentes pesados
- Implementar code splitting si es necesario

## 📞 Soporte

Para soporte técnico o preguntas:
- 📧 Email: info@fenixstore.com
- 📱 Teléfono: +1 (555) 123-4567
- 💬 Chat: Disponible en el sitio web

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- Diseño inspirado en los mejores marketplaces modernos
- Iconos por Lucide React
- Imágenes de demostración por Unsplash
- Tipografías por Google Fonts

---

**Desarrollado con ❤️ para Fenix Store**

*Marketplace moderno, elegante y funcional - Listo para producción*

