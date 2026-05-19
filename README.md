# KastorClone MVP

Este es el código fuente del MVP para la administración de comunidades.

## Arquitectura (Adaptación al Entorno de Previsualización)

Dado que este entorno de previsualización (AI Studio) utiliza un contenedor de puerto único para renderizar la aplicación web directamente, **el stack original solicitado (Next.js + NestJS) ha sido unificado en una arquitectura React SPA (Vite) + Express + Node.js en un solo servidor**. 

Mantenemos la **arquitectura modular sugerida** (Controladores, Servicios, Rutas) y utilizamos **Prisma ORM** con SQLite para que puedas probarlo ahora mismo sin necesidad de provisionar una base de datos externa PostgreSQL. 

El código está estructurado para que puedas migrarlo fácilmente a NestJS/Next.js o correrlo en un VPS con PostgreSQL (cambiando el provider en `prisma/schema.prisma`).

### Características Implementadas:
- **Autenticación**: JWT con roles (Admin, Administrador de Comunidad, Residente).
- **Gestión**: Comunidades, Unidades y Usuarios.
- **Tickets Automáticos**: Reglas de palabras clave que asignan prioridad, categoría y auto-asignan según el título.
- **Gastos Comunes**: Visión básica de cobros por unidad.
- **Comunicados**: Anuncios por comunidad.
- **Scripts de Seed**: Datos iniciales listos para probar (ver archivo /prisma/seed.ts).
- **Despliegue**: Se incluyen `Dockerfile` y `docker-compose.yml` listos para usar en un VPS.
