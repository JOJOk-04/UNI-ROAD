# 🛣️ UNI-ROAD — Marketplace Universitario (UANL)

**UNI-ROAD** es una plataforma web tipo marketplace exclusiva para la comunidad estudiantil de la **UANL**. Centraliza la compra, venta y oferta de servicios dentro de la universidad (comida, ropa, electrónica, libros, cursos y material escolar) en un entorno seguro, funcionando como intermediario directo entre estudiantes.

---

## ✨ Características Principales

- **Acceso exclusivo UANL:** Registro e inicio de sesión validado únicamente con correos institucionales (`@uanl.edu.mx`) mediante Supabase Auth.
- **Catálogo y Categorías:** Filtrado por categorías (Comida, Ropa Usada/Nueva, Electrónica, Libros y Cursos, Material Escolar) y barra de búsqueda.
- **Publicación con Imágenes Reales:** Subida directa de fotografías almacenadas en Supabase Storage.
- **Puntos de Entrega con Google Maps:** Cada producto muestra un punto de encuentro dentro de la universidad (ej. *Entrada de FIME*, *Explanada de Rectoría*) con enlace directo a Google Maps.
- **Contacto Directo:** Botón de conexión directa por WhatsApp con el vendedor.
- **Perfil y Reputación:** Gestión de publicaciones, personalización de foto de perfil, reseñas de vendedores (1 a 5 estrellas) y sistema de reportes.

---

## 🛠️ Tecnologías Utilizadas

- **Frontend:** React.js (JavaScript) + Vite
- **Estilos e Iconos:** Tailwind CSS v4 + Lucide React
- **Backend y Base de Datos (BaaS):** Supabase (PostgreSQL con RLS, Supabase Auth y Supabase Storage)

---

## 🚀 Cómo instalar e iniciar el proyecto localmente

### Requisitos previos
- Tener instalado [Node.js](https://nodejs.org/) (versión LTS recomendada).
- Tener instalado [Git](https://git-scm.com/).

### Pasos para correrlo

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/TU_USUARIO/UNI-ROAD.git
   cd UNI-ROAD
   ```

2. **Instalar las dependencias del proyecto:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir la plataforma en el navegador:**
   Mantén presionada la tecla `Ctrl` y haz clic en el enlace local que aparece en la terminal (por defecto `http://localhost:5173`).

---

## 🧪 Cómo probar la plataforma

1. **Iniciar sesión o registrarse:**
   - Crea una cuenta usando un correo con terminación `@uanl.edu.mx`, contraseña (mínimo 6 caracteres), nombre y teléfono a 10 dígitos (para activar el botón de WhatsApp).
   - *(Opcional — Cuenta de prueba)*:
     - **Correo:** `jorge.guevaratrs@uanl.edu.mx`
     - **Contraseña:** `joha2004`
2. **Explorar el catálogo:** Usa el menú lateral izquierdo para filtrar por categoría o haz clic en cualquier tarjeta para ver el detalle, la ubicación en Google Maps y el botón de WhatsApp.
3. **Publicar un artículo:** Haz clic en **"+ Publicar"** en la barra superior, sube una imagen, llena los datos y guarda para verlo en tiempo real.

> **Nota sobre la base de datos:** El proyecto usa el plan gratuito de Supabase, el cual se pausa tras 7 días de inactividad. Si la página no carga datos, solo hay que reactivar el proyecto desde el panel de Supabase (*Resume project*).

---

## 📂 Estructura del Proyecto

```text
src/
├── assets/       # Logos e imágenes estáticas
├── components/   # Navbar, Sidebar, ProductCard, Login, FormularioPublicar, etc.
├── context/      # Estado global de sesión
├── hooks/        # Funciones personalizadas
├── pages/        # Vistas principales
├── services/     # Configuración y cliente de Supabase (supabase.js)
└── App.jsx       # Layout y lógica principal
```
