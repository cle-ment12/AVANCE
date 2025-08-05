# 🚀 ESII App - Proyecto Final

Este proyecto implementa una aplicación móvil (simulada en web) para gestión de tareas y horarios, con un backend API REST, autenticación JWT y despliegue en Docker.

## 📋 Características

- ✅ **CRUD completo de Tareas** - Crear, leer, actualizar y eliminar tareas con campos extendidos (materia, fecha, prioridad).
- 🔐 **Autenticación JWT** - Seguridad para el acceso a la API.
- 🐳 **Docker** - Despliegue de la API y MongoDB en contenedores.
- 📱 **Frontend Móvil (HTML/CSS/JS)** - Interfaz de usuario inspirada en las capturas de pantalla de una aplicación móvil.
- 📚 **Documentación de API** - Endpoints documentados para referencia.

## 🛠️ Tecnologías

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Autenticación**: JWT, bcryptjs
- **Base de datos**: MongoDB
- **Contenedores**: Docker, Docker Compose
- **Frontend**: HTML, CSS, JavaScript vanilla (diseño móvil-first)

## 📊 Estructura del Proyecto

\`\`\`
tu-proyecto/
├── backend/
│   ├── server.js              # Servidor principal de la API
│   ├── package.json           # Dependencias del backend
│   ├── Dockerfile             # Configuración Docker para el backend
│   ├── docker-compose.yml     # Orquestación de contenedores (backend + mongo)
│   └── .env                   # Variables de entorno del backend
├── frontend/
│   ├── index.html         # Frontend de la aplicación móvil (SPA)
│   ├── style.css          # Estilos CSS para el frontend
│   └── script.js          # Lógica JavaScript del frontend
└── README.md             # Este archivo
\`\`\`

## 🚀 Instalación y Ejecución

### Paso 1: Iniciar el Backend (API)

1.  **Navega a la carpeta `backend`:**
    \`\`\`bash
    cd backend
    \`\`\`
2.  **Ejecuta con Docker Compose (recomendado):**
    \`\`\`bash
    docker-compose up --build
    \`\`\`
    *   Esto construirá la imagen de tu API y levantará el contenedor de MongoDB.
    *   Tu API estará disponible en: `http://localhost:3000` (o la IP de tu máquina si accedes desde otro dispositivo).

    **Alternativa (sin Docker, si tienes Node.js y MongoDB instalados localmente):**
    \`\`\`bash
    # Instalar dependencias del backend
    npm install
    # Iniciar el servidor
    npm start
    \`\`\`

### Paso 2: Abrir el Frontend (Aplicación Móvil Web)

El frontend es una aplicación estática HTML/CSS/JS. No necesita un servidor Node.js para ejecutarse, solo un navegador web.

1.  **Navega a la carpeta `frontend` en tu explorador de archivos.**
2.  **Abre el archivo `index.html` directamente en tu navegador web.**
    *   La aplicación simulará una experiencia móvil.
    *   Intentará conectarse a la API en `http://localhost:3000`.

**¡Importante!**
*   Asegúrate de que el backend esté corriendo (`docker-compose up --build` en la carpeta `backend`) **antes** de abrir el `index.html` del frontend.
*   El frontend está diseñado para una experiencia móvil, por lo que se verá mejor en un navegador con las herramientas de desarrollador abiertas en modo "dispositivo móvil" o en un dispositivo móvil real.

## 🔗 Endpoints de la API

### Base URL: `http://localhost:3000/api` (cuando el backend está corriendo)

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Tareas (Requieren autenticación)
- `GET /api/tasks` - Obtener todas las tareas
- `GET /api/tasks/:id` - Obtener tarea específica
- `POST /api/tasks` - Crear nueva tarea
- `PUT /api/tasks/:id` - Actualizar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

## 🔐 Autenticación

Todos los endpoints de tareas requieren un token JWT en el header:
\`\`\`
Authorization: Bearer <tu-token-jwt>
\`\`\`

## 🎯 Cumplimiento de Rúbrica

- **CRUD (20%)**: ✅ API REST completa con operaciones CRUD para tareas (incluyendo materia, fecha, prioridad).
- **JWT (30%)**: ✅ Autenticación y autorización con JWT.
- **Docker (30%)**: ✅ Contenedores con MongoDB incluido.
- **Consumo (10%)**: ✅ Frontend móvil que consume la API.
- **Documentación (10%)**: ✅ Endpoints documentados (puedes crear un `api-docs.html` separado en `frontend/` si lo necesitas, o usar Postman/cURL).

## 🧪 Pruebas

1.  **Iniciar Backend:** Sigue el "Paso 1" de Instalación y Ejecución.
2.  **Abrir Frontend:** Sigue el "Paso 2" de Instalación y Ejecución.
3.  **Interactuar:**
    *   Regístrate como nuevo usuario.
    *   Inicia sesión.
    *   Crea nuevas tareas (con título, materia, fecha, prioridad).
    *   Marca tareas como completadas, edítalas y elimínalas.
    *   Explora las secciones de "Horarios" y "Recordatorios" (estas son solo UI de ejemplo y no están conectadas al backend en esta versión).

## 📝 Notas

-   Los tokens JWT no tienen expiración en este ejemplo (para simplificar las pruebas).
-   En producción, considera agregar validaciones adicionales y manejo de errores más robusto.
-   La base de datos se reinicia cada vez que se ejecuta `docker-compose down -v`.
-   Las funcionalidades de "Horarios" y "Recordatorios" en el frontend son solo de interfaz de usuario y no tienen integración con el backend en esta versión para mantener la simplicidad. Si necesitas que sean funcionales, se requeriría extender el backend con modelos y endpoints adicionales.
