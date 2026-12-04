# Tareas · Backend (API REST)

API para una aplicación de tareas con categorías. Hecha con **Node.js + Express + MongoDB (Mongoose)**. Incluye registro con verificación por correo, login con JWT y CRUD protegido de tareas y categorías.

## Tecnologías

Node.js, Express, MongoDB Atlas + Mongoose, JWT (`jsonwebtoken`), `bcrypt` para hashear contraseñas, `nodemailer` para el correo de verificación, `dotenv`, `cors`.

## Arquitectura

```
src/
  config/        conexión a la base de datos
  routes/        definición de rutas
  controllers/   manejo de request / response
  services/      lógica de negocio
  repositories/  acceso a la base de datos
  models/        esquemas de Mongoose (User, Category, Task)
  middlewares/   autenticación JWT
  utils/         mailer, manejo de rutas inexistentes
  app.js         configuración de Express (CORS, JSON, rutas, errores)
  server.js      arranque del servidor
```

Los controllers solo manejan request/response; la lógica está en services y el acceso a datos en repositories. Hay manejo centralizado de errores y CORS.

## Instalación

```bash
npm install
```

Crear un archivo `.env` (ver `.env.example`) y arrancar:

```bash
npm run dev     # desarrollo con nodemon
npm start       # producción
```

## Variables de entorno

```
PORT=3000
MONGO_URI=mongodb+srv://usuario:password@cluster.mongodb.net/tareas
JWT_SECRET=una_clave_larga_y_secreta
CLIENT_URL=http://localhost:5173
# Datos del correo para la verificación (nodemailer)
MAIL_HOST=
MAIL_PORT=
MAIL_USER=
MAIL_PASS=
```

> Usá los mismos nombres de variables que tenés en tu `.env`. `CLIENT_URL` es la URL del frontend permitida por CORS (sin `/` al final).

## Modelos

**User**: nombre, email, contraseña (hasheada), estado de verificación.

**Category**: `name` (string, requerido), `color` (string, por defecto `#3b82f6`), `user` (referencia al usuario).

**Task**: `title` (requerido), `description`, `status` (`pendiente` | `en_progreso` | `hecha`), `dueDate` (fecha), `category` (referencia a Category, requerida), `user` (referencia a User). Relación Task → Category resuelta con `ref`.

## Endpoints

Las rutas de categorías y tareas requieren el header `Authorization: Bearer <token>`.

### Auth

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/register` | Registra un usuario y envía el mail de verificación |
| GET | `/auth/verify/:token` | Verifica la cuenta con el token recibido por mail |
| POST | `/auth/login` | Devuelve el JWT (con expiración) |

Ejemplo `POST /auth/register`:
```json
{ "name": "Ana", "email": "ana@mail.com", "password": "123456" }
```

Ejemplo `POST /auth/login`:
```json
{ "email": "ana@mail.com", "password": "123456" }
```

### Categorías (protegidas)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/categories` | Lista las categorías del usuario |
| GET | `/categories/:id` | Detalle |
| POST | `/categories` | Crea una categoría |
| PUT | `/categories/:id` | Edita |
| DELETE | `/categories/:id` | Elimina |

Ejemplo `POST /categories`:
```json
{ "name": "Trabajo", "color": "#3b82f6" }
```

### Tareas (protegidas)

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/tasks` | Lista las tareas del usuario |
| GET | `/tasks/:id` | Detalle |
| POST | `/tasks` | Crea una tarea |
| PUT | `/tasks/:id` | Edita |
| DELETE | `/tasks/:id` | Elimina |

Ejemplo `POST /tasks`:
```json
{
  "title": "Preparar entrega",
  "description": "Subir el trabajo final",
  "status": "pendiente",
  "dueDate": "2026-12-10",
  "category": "ID_DE_LA_CATEGORIA"
}
```

## Códigos de respuesta

`200` OK · `201` creado · `400` datos inválidos · `401` token faltante, inválido o vencido · `404` no encontrado · `500` error del servidor.

## Probar la API

Importar `Tareas-API.postman_collection.json` en Postman. El login guarda el token solo, y crear categoría o tarea guarda sus IDs para los pedidos siguientes. Para probar el deploy, cambiar la variable `baseUrl` por la URL de Render.

## Deploy

Desplegado en Render:

- Build command: `npm install`
- Start command: `node src/server.js`
- Variables de entorno cargadas en el panel de Render (`CLIENT_URL` con la URL del frontend en Vercel).
- En MongoDB Atlas, Network Access permite `0.0.0.0/0`.

## Enlaces

- API desplegada: _pegar URL_
- Frontend: _pegar URL_
