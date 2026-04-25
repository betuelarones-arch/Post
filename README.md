# 🌐 SocialSpace - Plataforma Social Moderna

Una aplicación web social completa con CRUD de posts, diseño glassmorphism premium y arquitectura backend profesional.

## ✨ Características

### 🏗️ Backend Robusto
- **Node.js + Express + MongoDB + Mongoose**
- **Arquitectura MVC** con patrones Repository-Service-Controller
- **Validaciones multicapa** (Frontend + Backend + Base de datos)
- **CRUD completo** de posts con todas las operaciones RESTful
- **Procesamiento inteligente** de hashtags y timestamps automáticos

### 🎨 Frontend Premium
- **Diseño Glassmorphism** con tema oscuro elegante
- **Three.js**: Fondos 3D interactivos con partículas
- **Anime.js**: Animaciones fluidas y microinteracciones
- **Materialize CSS** personalizado con branding moderno
- **100% Responsive** con mobile-first approach
- **AJAX** para operaciones asíncronas sin recargas

### 🚀 Funcionalidades
- ✅ **Crear posts** con validaciones en tiempo real
- ✅ **Lista dinámica** con filtros y búsqueda
- ✅ **Editar posts** con formulario precargado
- ✅ **Eliminar posts** con animaciones y confirmación
- ✅ **Vista detallada** con metadatos completos
- ✅ **Sistema de hashtags** con procesamiento automático

## 🛠️ Stack Tecnológico

### Backend
```
Node.js          - Runtime environment
Express.js       - Web framework
MongoDB          - Base de datos NoSQL
Mongoose         - ODM para MongoDB
EJS              - Template engine
Method-Override  - Soporte PUT/DELETE en forms
```

### Frontend
```
Materialize CSS  - UI Framework
Three.js          - Gráficos 3D
Anime.js          - Animaciones
Google Fonts      - Tipografía
Material Icons    - Iconos
```

## 📦 Instalación

### Prerrequisitos
- Node.js (v16+)
- MongoDB instalado y corriendo
- Git

### Pasos
```bash
# 1. Clonar el repositorio
git clone https://github.com/betuelarones-arch/Post.git
cd Post

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tu configuración

# 4. Iniciar MongoDB (si no está corriendo)
mongod

# 5. Poblar datos de prueba
node src/utils/seed.js

# 6. Iniciar aplicación
npm run dev
```

## 🔧 Configuración

### Variables de Entorno (.env)
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/socialspace
NODE_ENV=development
```

### Datos de Prueba
Ejecuta los comandos en `test-data.js` en tu consola MongoDB para crear usuarios y posts de ejemplo.

## 📁 Estructura del Proyecto

```
src/
├── controllers/     # Lógica de controladores
├── models/         # Modelos Mongoose
├── repositories/   # Patrón Repository
├── services/       # Lógica de negocio
├── routes/         # Definición de rutas
├── views/          # Templates EJS
└── utils/          # Utilidades
```

## 🎯 Modelos de Datos

### User Model
```javascript
{
  name: String,
  lastName: String,
  email: { type: String, unique: true },
  age: { type: Number, min: 18, required: true },
  phoneNumber: String,
  password: { type: String, minlength: 8, required: true },
  createdAt: { type: Date, default: Date.now }
}
```

### Post Model
```javascript
{
  title: { type: String, minlength: 5, maxlength: 30, required: true },
  content: { type: String, minlength: 10, required: true },
  hashtags: [String],
  imageUrl: String,
  user: { type: ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: Date
}
```

## 🌐 Endpoints API

### Posts CRUD
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/posts` | Lista todos los posts |
| GET | `/posts/create` | Formulario crear post |
| POST | `/posts` | Crear nuevo post |
| GET | `/posts/:id` | Ver post específico |
| GET | `/posts/:id/edit` | Formulario editar post |
| PUT | `/posts/:id` | Actualizar post |
| DELETE | `/posts/:id` | Eliminar post |

## 🎨 Características de Diseño

- **Glassmorphism**: Efectos de cristal con transparencias
- **Temas Oscuros**: Interfaz elegante moderna
- **Fondos 3D**: Partículas interactivas con Three.js
- **Animaciones**: Transiciones suaves con Anime.js
- **Responsive**: Adaptación perfecta a todos los dispositivos

## 🚀 Despliegue

### Producción
```bash
# Build para producción
npm run build

# Iniciar en modo producción
npm start
```

### Docker (Opcional)
```bash
# Construir imagen
docker build -t socialspace .

# Ejecutar contenedor
docker run -p 3001:3001 socialspace
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crear feature branch (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

**[Tu Nombre]** - *Desarrollador Full Stack*

- GitHub: [@betuelarones-arch](https://github.com/betuelarones-arch)
- Portfolio: [Tu Portfolio]

## 🙏 Agradecimientos

- [Materialize CSS](https://materializecss.com/) - Framework UI
- [Three.js](https://threejs.org/) - Librería 3D
- [Anime.js](https://animejs.com/) - Librería de animaciones
- [Mongoose](https://mongoosejs.com/) - ODM para MongoDB

---

**⭐ Si te gusta el proyecto, no olvides darle estrella!**
