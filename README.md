# Talleres de Programación Web 2

Implementación progresiva de los talleres del curso hasta la semana 12 usando JavaScript, Node.js, Express, PostgreSQL, Prisma, Socket.IO, microservicios, Docker y Redis.

## Proyecto integrador: CampusEats

CampusEats es una API para gestionar productos, usuarios y pedidos de una cafetería universitaria. El código evoluciona desde un servidor HTTP nativo (`servidor.js`) hasta una API con persistencia, autenticación, tiempo real, servicios externos y un stack reproducible con Docker Compose.

El mapa de cada taller, sus objetivos y la relación con el código está en [`docs/talleres-semanas-1-12.md`](docs/talleres-semanas-1-12.md).

## Requisitos

- Node.js 22 o superior.
- Docker Desktop con Compose.
- Git.

## Arranque recomendado

```powershell
Copy-Item .env.example .env
npm install
docker compose up --build -d
docker compose exec api npx prisma migrate deploy
docker compose exec api npx prisma db seed
```

La API queda disponible en `http://localhost:4000`.

## Scripts

```powershell
npm run dev          # desarrollo con nodemon
npm start            # ejecución normal
npm run check        # validación de sintaxis JavaScript
```

## Rutas principales

- `POST /api/auth/registro` y `POST /api/auth/login`.
- `GET /api/productos`, `GET /api/productos/:id`.
- CRUD administrativo de `/api/productos`.
- `POST /api/pedidos` y consultas protegidas de `/api/pedidos`.
- Consultas administrativas de `/api/usuarios`.
- Socket.IO en el mismo servidor HTTP para notificar cambios de pedidos.

Las contraseñas se guardan con bcrypt, el usuario de un pedido se obtiene del JWT y la creación del pedido/actualización de inventario usa una transacción de Prisma.

## Seguridad del entorno

No subas `.env`, credenciales ni datos generados. Usa `.env.example` como plantilla y cambia todos los secretos antes de desplegar.
