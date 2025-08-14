# 🚀 Guía de Despliegue - Fenix Store

## Despliegue en Vercel (Recomendado)

### Método 1: Conexión con Repositorio Git

1. **Subir código a GitHub/GitLab/Bitbucket**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Fenix Store Marketplace"
   git remote add origin <tu-repositorio>
   git push -u origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "New Project"
   - Conecta tu repositorio
   - Vercel detectará automáticamente que es un proyecto React

3. **Configuración Automática**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Método 2: Despliegue Directo con CLI

1. **Instalar Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login en Vercel**
   ```bash
   vercel login
   ```

3. **Desplegar**
   ```bash
   # Desde la carpeta del proyecto
   vercel --prod
   ```

## Despliegue en Netlify

1. **Build del proyecto**
   ```bash
   npm run build
   ```

2. **Subir a Netlify**
   - Ve a [netlify.com](https://netlify.com)
   - Arrastra la carpeta `dist` al área de despliegue
   - O conecta tu repositorio Git

3. **Configuración**
   - Build command: `npm run build`
   - Publish directory: `dist`

## Despliegue en GitHub Pages

1. **Instalar gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Agregar scripts en package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://tu-usuario.github.io/fenix-store"
   }
   ```

3. **Desplegar**
   ```bash
   npm run deploy
   ```

## Variables de Entorno

### Para Producción
```env
# .env.production
VITE_API_URL=https://api.fenixstore.com
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_GOOGLE_ANALYTICS_ID=GA_...
```

### Para Desarrollo
```env
# .env.local
VITE_API_URL=http://localhost:3001
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## Optimizaciones Pre-Despliegue

### 1. Optimizar Imágenes
```bash
# Comprimir imágenes (opcional)
npm install --save-dev imagemin imagemin-webp
```

### 2. Análisis del Bundle
```bash
npm run build
npx vite-bundle-analyzer dist
```

### 3. Verificar Performance
- Usar Lighthouse en Chrome DevTools
- Verificar Core Web Vitals
- Optimizar métricas de carga

## Configuración de Dominio Personalizado

### En Vercel
1. Ve a tu proyecto en Vercel Dashboard
2. Settings → Domains
3. Agrega tu dominio personalizado
4. Configura DNS según las instrucciones

### Configuración DNS
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.19.61
```

## Monitoreo y Analytics

### Google Analytics
```html
<!-- En index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry para Error Tracking
```bash
npm install @sentry/react @sentry/tracing
```

## SSL y Seguridad

- Vercel y Netlify proporcionan SSL automático
- Configurar headers de seguridad
- Implementar CSP (Content Security Policy)

## Backup y Versionado

```bash
# Crear tags para releases
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

## Checklist Pre-Despliegue

- [ ] ✅ Todas las funcionalidades probadas
- [ ] ✅ Responsive design verificado
- [ ] ✅ Performance optimizada
- [ ] ✅ SEO básico implementado
- [ ] ✅ Variables de entorno configuradas
- [ ] ✅ Error boundaries implementados
- [ ] ✅ Loading states agregados
- [ ] ✅ Accesibilidad verificada
- [ ] ✅ Cross-browser testing
- [ ] ✅ Documentación actualizada

## Rollback en Caso de Problemas

### Vercel
```bash
# Ver deployments
vercel ls

# Hacer rollback a deployment anterior
vercel rollback <deployment-url>
```

### Manual
```bash
# Revertir a commit anterior
git revert HEAD
git push origin main
```

## Soporte Post-Despliegue

1. **Monitoreo**: Configurar alertas para errores
2. **Analytics**: Revisar métricas regularmente  
3. **Updates**: Mantener dependencias actualizadas
4. **Backups**: Programar backups regulares

---

**¡Tu Fenix Store está listo para conquistar el mundo! 🌟**

