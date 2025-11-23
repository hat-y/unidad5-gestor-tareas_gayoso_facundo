# Task Manager

Gestor de tareas

## Arquitectura

- Backend: Node.js + Express + TypeScript + MySQL
- Frontend: HTML + CSS + JavaScript vanilla
- Proxy: Nginx
- Base de datos: MySQL 8.0
- Orquestación: Docker Compose

## API Endpoints

- GET /api/tasks - Listar tareas
- POST /api/tasks - Crear tarea
- GET /api/tasks/:id - Obtener tarea
- PUT /api/tasks/:id - Actualizar tarea
- DELETE /api/tasks/:id - Eliminar tarea

## Ejecución

```bash
docker-compose up --build
```

```bash
docker-compose down
```

## Variables de Entorno (Backend)

- PORT: 3001
- DB_HOST: mysql
- DB_PORT: 3306
- DB_USER: taskuser
- DB_PASSWORD: taskpassword
- DB_NAME: taskmanager
- CORS_ORIGIN: http://localhost

## Flujo

Nginx (puerto 80) -> Backend (/api/_) o Frontend (/_) -> MySQL

