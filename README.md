# DRINK HOUSE

Proyecto full stack para DRINK HOUSE - Experiencia de Consumo Innovadora.

## Estructura del Proyecto

```
DRINK HOUSE (2)/
├── frontend/       # Aplicación React
├── backend/        # Servidor Express con SQLite
├── recursos/       # Recursos originales (imágenes, etc.)
├── index.html      # Archivo HTML original
└── style.css       # Estilos CSS originales
```

## Instalación y Ejecución

### Frontend

1. Navega a la carpeta frontend:
   ```bash
   cd frontend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Ejecuta el servidor de desarrollo:
   ```bash
   npm start
   ```
   El frontend estará disponible en http://localhost:3000

### Backend

1. Navega a la carpeta backend:
   ```bash
   cd backend
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Ejecuta el servidor:
   - Modo desarrollo (con nodemon):
     ```bash
     npm run dev
     ```
   - Modo producción:
     ```bash
     npm start
     ```
   El backend estará disponible en http://localhost:5000

## Rutas API

- `GET /api/health` - Verificar estado del servidor
- `GET /api/productos` - Obtener todos los productos
- `GET /api/desarrolladores` - Obtener todos los desarrolladores

## Tecnologías

- **Frontend**: React, TypeScript, CSS
- **Backend**: Node.js, Express, SQLite (better-sqlite3)
