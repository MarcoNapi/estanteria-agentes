# Registro de rondas develop ↔ testing

Bitácora que mantiene el orquestador. Cada ronda: qué se pidió, veredicto de testing, directrices
incumplidas y qué se corrigió.

## Ronda 1: aplicación completa

- **Encargo a develop:** implementar Estantería entera según `docs/ESPECIFICACION.md` (auth, CRUD,
  filtros, búsqueda, estadísticas, cambio rápido de estado, migración con RLS, tests y `test:rls`).
- **Entrega de develop:** `npm run check` OK (87 tests). `test:rls` falla como se esperaba: la tabla
  aún no existía.
- **Orquestador:** revisa y aplica `supabase/migrations/0001_estanteria_books.sql` y recarga la caché
  de PostgREST. `test:rls` pasa las 10 comprobaciones.
- **Veredicto de testing: RECHAZADO**
  - `FUN-03`: buscar `*` lo convertía en comodín (`search.ts` cambiaba `*` por `_`), así que `?q=*`
    devolvía libros que no lo contienen.
  - `CAL-05`: `search-form.tsx` llevaba `"use client"` sin usar estado, efectos ni eventos.
- **Sugerencias de testing que el orquestador convierte en tarea:** errores "unstable value
  Date.now() while prerendering" en cada ruta privada (`getUser()` durante el prerender) y el
  `<select>` de cambio rápido, que no se revierte si el guardado falla.

## Ronda 2: correcciones

- **Encargo a develop:** los fallos `FUN-03` y `CAL-05` de testing (literales) más las tareas del
  orquestador: errores de prerender, `<select>` que no se revierte y mensaje de id no válido.
- **Entrega de develop:**
  - La búsqueda pasa de `ilike` a `imatch` con el texto escapado como regex literal, porque PostgREST
    no deja escapar `*` en `ilike`.
  - `search-form.tsx` vuelve a ser Server Component.
  - `await connection()` en `requireUser()`.
  - `useOptimistic` en el selector de estado.
  - 89 tests.
- **Orquestador:** acepta el cambio a `imatch` y actualiza `docs/ESPECIFICACION.md`.
- **Veredicto de testing: APROBADO**
  - Las 33 directrices en OK, `test:rls` pasa 10/10 y el log del servidor queda limpio (0 errores de
    prerender frente a 119 en la ronda 1).
  - Testing probó la búsqueda literal con `* . ( % _ , " \ [ ] { } | ^ $ + ?`.
- **Siguiente paso:** commit y despliegue en producción.

## Despliegue

- **Orquestador:** commit `9c98fac` y despliegue en producción con `vercel --prod`. Variables de
  entorno en Vercel: URL, clave publicable y clave secreta (esta como Secret).
- **Vercel Authentication desactivada** (Deployment Protection), así que la URL es pública.
- **Verificación sin sesión:** `/`, `/entrar` y `/registro` dan 200; `/estanteria` da 307 a
  `/entrar`. Con el usuario de prueba, el login, el listado y las estadísticas funcionan en
  producción.
- **Logs de producción:** 0 errores.
