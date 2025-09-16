# Ecommerce Backend – Entrega 1

## Requisitos
- Node 18+
- MongoDB corriendo local
- Variables de entorno: ver `.env.example`

## Correr
```bash
npm i
npm run dev

Endpoints

Auth

POST /api/sessions/register

POST /api/sessions/login → { token }

GET /api/sessions/current (Bearer token)

Users (protegidos)

GET /api/users (admin)

GET /api/users/:id (admin o el propio)

POST /api/users (admin)

PUT /api/users/:id (admin o el propio, rehash si cambia password)

DELETE /api/users/:id (admin o el propio)

Notas

Passwords con bcrypt.hashSync.

Autenticación con passport-jwt.

Middleware de autorización por rol.