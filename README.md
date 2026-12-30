# CRUD Full-Stack

Aplicación para gestionar categorías y productos relacionados con Angular y una API REST en Node.js, Express, Sequelize y MySQL.

## Estructura

- `backend/` contiene la API, modelos Sequelize, rutas, configuración, documentación Swagger y colección Postman.
- `frontend/` contiene la aplicación Angular.
- Las credenciales locales se configuran en `backend/.env`. Ese archivo se ignora en Git. Para otra máquina, copia `backend/.env.example` a `backend/.env` y completa la configuración de MySQL.

## Requisitos

Node.js, npm y MySQL de XAMPP. Crea la base `api_productos` en phpMyAdmin si aún no existe.

## Ejecutar

Abre dos terminales desde la raíz del repositorio.

Terminal 1

```powershell
cd backend
npm install
npm run dev
```

Terminal 2

```powershell
cd frontend
npm install
npm start
```

La API queda en `http://localhost:3000/api`, Swagger en `http://localhost:3000/api/docs` y Angular en `http://localhost:4200`.

## Probar el CRUD

En Angular, abre Productos o Categorías desde la navegación. Crea primero una categoría. Luego crea un producto y selecciónala en el formulario. Edita y elimina desde la tabla. Después de cada operación la lista vuelve a consultarse automáticamente. Una categoría con productos asociados no se puede eliminar hasta eliminar o reasignar esos productos.

También puedes importar `backend/postman_collection.json` en Postman o usar Swagger UI.
