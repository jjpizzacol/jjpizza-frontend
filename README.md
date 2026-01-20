# JJ Pizza - Frontend

Aplicación web frontend para el menú digital de Pizzería JJ, desarrollada con React, Vite y CSS moderno.

## 🚀 Tecnologías

- **React** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS Vanilla** - Estilos personalizados
- **Context API** - Gestión de estado del carrito
- **LocalStorage** - Persistencia del carrito

## ✨ Características

- 🍕 Menú interactivo de productos
- 🛒 Carrito de compras con persistencia
- 📱 Diseño 100% responsivo
- 🌙 Tema oscuro moderno con glassmorphism
- 🎨 Animaciones suaves y efectos hover
- 📲 Integración con WhatsApp para pedidos
- 🔍 Filtrado por categorías
- 💰 Cálculo automático de totales

## 📋 Requisitos Previos

- Node.js v16 o superior
- npm o yarn
- Backend API corriendo (ver [backend repository](https://github.com/TU_USUARIO/jj-pizza-backend))

## 🔧 Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/TU_USUARIO/jj-pizza-frontend.git
cd jj-pizza-frontend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**

Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con la URL de tu backend:

```env
VITE_API_URL=http://localhost:5000/api
```

Para producción, usa la URL de tu backend desplegado:

```env
VITE_API_URL=https://tu-backend.com/api
```

## 🏃‍♂️ Ejecutar la Aplicación

### Modo Desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Build para Producción
```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

### Preview de Producción
```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx       # Encabezado con redes sociales
│   │   ├── ProductMenu.jsx  # Menú con filtros
│   │   ├── ProductCard.jsx  # Tarjeta de producto
│   │   ├── Cart.jsx         # Panel del carrito
│   │   ├── CartButton.jsx   # Botón flotante
│   │   ├── CheckoutModal.jsx # Modal de checkout
│   │   └── Footer.jsx       # Pie de página
│   ├── context/
│   │   └── CartContext.jsx  # Estado global del carrito
│   ├── services/
│   │   └── api.js           # Cliente API
│   ├── App.jsx              # Componente principal
│   ├── App.css
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Sistema de diseño
├── public/                  # Assets estáticos
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Personalización

### Actualizar Redes Sociales

Edita `src/components/Header.jsx`:

```javascript
const socialLinks = {
  whatsapp: 'https://wa.me/TU_NUMERO',
  facebook: 'https://facebook.com/TU_PAGINA',
  instagram: 'https://instagram.com/TU_USUARIO',
  tiktok: 'https://tiktok.com/@TU_USUARIO'
};
```

### Actualizar WhatsApp para Pedidos

Edita `src/components/CheckoutModal.jsx`:

```javascript
const whatsappNumber = '57XXXXXXXXXX'; // Tu número con código de país
```

### Cambiar Tarifa de Domicilio

Edita `src/context/CartContext.jsx`:

```javascript
const DELIVERY_FEE = 2000; // En COP
```

### Personalizar Colores

Edita `src/index.css`:

```css
:root {
  --color-accent-primary: #ff6b35;
  --color-accent-secondary: #f7931e;
  /* Más colores... */
}
```

## 🚀 Despliegue

### Vercel (Recomendado)

1. Instalar Vercel CLI:
```bash
npm i -g vercel
```

2. Desplegar:
```bash
vercel
```

3. Configurar variables de entorno en el dashboard de Vercel:
   - `VITE_API_URL`: URL de tu backend en producción

### Netlify

1. Crear cuenta en [Netlify](https://netlify.com)
2. Conectar repositorio de GitHub
3. Configurar build:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Variables de entorno:
   - `VITE_API_URL`: URL de tu backend

### GitHub Pages

```bash
# Instalar gh-pages
npm install --save-dev gh-pages

# Agregar scripts a package.json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Desplegar
npm run deploy
```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Preview del build de producción
- `npm run lint` - Ejecuta ESLint

## 🔌 Integración con Backend

La aplicación se comunica con el backend a través de `src/services/api.js`:

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

Asegúrate de que el backend esté corriendo y accesible.

## 📱 Funcionalidades del Carrito

- ✅ Agregar productos
- ✅ Incrementar/decrementar cantidades
- ✅ Eliminar productos
- ✅ Persistencia en localStorage
- ✅ Cálculo automático de subtotal y total
- ✅ Tarifa de domicilio incluida
- ✅ Contador de items en botón flotante

## 💬 Sistema de Pedidos

1. Usuario agrega productos al carrito
2. Click en "Finalizar Pedido"
3. Completa formulario con:
   - Nombre completo
   - Dirección de entrega
   - Indicaciones adicionales (opcional)
4. Click en "Enviar Pedido por WhatsApp"
5. Se abre WhatsApp con mensaje pre-formateado
6. Carrito se limpia automáticamente

## 🎨 Diseño

- **Tema:** Oscuro moderno
- **Efectos:** Glassmorphism, gradientes
- **Tipografía:** Google Fonts (Inter, Outfit)
- **Paleta:** Naranja (#ff6b35) y Amarillo (#f7931e)
- **Responsive:** Mobile-first design

## 🐛 Troubleshooting

### Error: "Failed to fetch products"
- Verificar que el backend esté corriendo
- Verificar la URL en `.env`
- Verificar CORS en el backend

### El carrito no persiste
- Verificar que localStorage esté habilitado
- Limpiar caché del navegador

### Imágenes no cargan
- Verificar URLs de imágenes en la base de datos
- Verificar conexión a internet

## 📝 Licencia

MIT

## 👨‍💻 Autor

Pizzería JJ

## 🔗 Enlaces

- [Backend Repository](https://github.com/TU_USUARIO/jj-pizza-backend)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

---

**Desarrollado con ❤️ usando React y Vite**
