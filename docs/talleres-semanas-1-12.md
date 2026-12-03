# Talleres desarrollados: semanas 1–12

Este documento es la guía de estudio y el índice de evidencias del repositorio. Cada semana conserva una pieza ejecutable o una decisión de diseño que se reutiliza en CampusEats.

## Semana 1 — Internet y HTTP

Taller: diseccionar una petición HTTP y crear el primer script Node.

- Evidencia: `servidor.js`, `api.http` y las rutas de prueba.
- Practica método, URL, headers, body, códigos de estado y cliente/servidor.

## Semana 2 — Arquitecturas y modelado

Taller: definir el dominio de CampusEats antes de programar.

- Agregados: `Usuario`, `Producto`, `Pedido` y `PedidoItem`.
- Capas: rutas → controladores → servicios → Prisma.
- Evidencia: `prisma/schema.prisma`.

## Semana 3 — Node.js a fondo

Taller: API CRUD de productos en memoria sin framework.

- Evidencia: `servidor.js`.
- Practica módulos ES, `node:http`, parsing de URL, JSON y errores.

## Semana 4 — Express

Taller: migrar la API nativa a Express con arquitectura por capas.

- Evidencia: `src/app.js`, `src/routes/`, `src/controllers/` y `src/services/`.

## Semana 5 — REST y validación

Taller: formalizar el contrato de CampusEats.

- Evidencia: `src/middlewares/validar.js` y `src/middlewares/errores.js`.
- Incluye recursos REST, validación de payloads, errores JSON y códigos HTTP.

## Semana 6 — PostgreSQL + Prisma I

Taller: pasar de memoria a persistencia real con migraciones code-first.

- Evidencia: `prisma/schema.prisma`, `prisma/migrations/`, `src/db.js` y `prisma/seed.js`.
- PostgreSQL se levanta con Compose y Prisma genera el cliente en `src/generated/prisma`.

## Semana 7 — Relaciones y transacciones

Taller: pedidos con relaciones 1-N, consultas anidadas y rollback.

- Evidencia: `src/services/pedidos.service.js` y `experimentos/carrera-pedidos.mjs`.
- El pedido valida productos, calcula total, descuenta stock y confirma todo dentro de una transacción.

## Semana 8 — Autenticación y roles

Taller: registro, login y autorización por rol.

- Evidencia: `src/services/auth.service.js`, `src/middlewares/auth.js` y `src/routes/auth.routes.js`.
- bcrypt protege contraseñas y JWT identifica al usuario. El rol inicial siempre es `CLIENTE`.

## Semana 9 — Servicios externos

Taller: integrar correo, archivos, SMS y una API de terceros sin mezclar responsabilidades.

- Evidencia: `src/services/email.service.js`, `src/services/sms.service.js` y `src/middlewares/subirImagen.js`.
- Las integraciones se encapsulan en servicios y se configuran con variables de entorno.

## Semana 10 — Tiempo real

Taller: notificar cambios de pedidos con Socket.IO.

- Evidencia: `src/tiemporeal.js`, `public/cliente.html` y `public/admin.html`.
- HTTP y Socket.IO comparten el servidor de `src/server.js`; los eventos nacen en la capa de servicio.

## Semana 11 — Microservicios

Taller: separar notificaciones y pagos simulados del monolito.

- Evidencia: servicios desacoplados en `src/services/` y experimentos en `experimentos/`.
- La comunicación externa debe considerar timeout, errores de red e idempotencia.

## Semana 12 — Docker, Compose y Redis

Taller: levantar todo el stack con un comando.

- Evidencia: `Dockerfile`, `docker-compose.yml` y `src/cache.js`.
- Compose coordina API, PostgreSQL y Redis; los volúmenes preservan datos.
- Verificación: `docker compose up --build -d`, `docker compose ps` y `curl http://localhost:4000/salud`.

## Criterio de entrega

Desde un clon limpio, el proyecto debe instalar dependencias, levantar el stack con Compose, ejecutar migraciones/seed y responder al endpoint de salud. Los secretos locales permanecen fuera del repositorio.
