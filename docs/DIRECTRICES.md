# DIRECTRICES de obligado cumplimiento

Este documento es el contrato entre **develop** (que lo cumple) y **testing** (que lo verifica).
Cada directriz tiene un ID; los informes de testing citan ese ID. Una sola directriz incumplida hace que
la entrega sea `RECHAZADO`.

Solo el orquestador puede modificar este archivo.

---

## SEG: Seguridad

- **SEG-01 Sin secretos en el repositorio.** Ningún archivo versionado contiene claves (`sb_secret_`,
  `sb_publishable_`, JWT `eyJ...`, contraseñas). Los valores se leen de `process.env`. Existe
  `.env.example` con los nombres de las variables y valores vacíos.
- **SEG-02 Clave secreta aislada.** `SUPABASE_SECRET_KEY` solo aparece en `src/lib/supabase/admin.ts`,
  que empieza con `import "server-only"`. Ningún archivo con `"use client"` importa `admin.ts`.
- **SEG-03 RLS en todas las tablas.** Cada tabla de la migración tiene `enable row level security` y
  políticas de `select`, `insert`, `update` y `delete` limitadas a `user_id = (select auth.uid())`, solo
  para el rol `authenticated`. El rol `anon` no tiene permisos sobre las tablas.
- **SEG-04 Autenticación en cada acción.** Toda Server Action y todo Route Handler que lea o mute datos
  privados obtiene el usuario con `supabase.auth.getUser()` y termina sin hacer nada si no hay usuario.
  `getSession()` no se usa para decidir permisos.
- **SEG-05 Validación en servidor.** Todo dato de entrada (FormData, params, searchParams) se valida en
  el servidor con un esquema zod mediante `safeParse` antes de usarse. Los `id` se validan como UUID.
- **SEG-06 Rutas privadas protegidas.** `src/proxy.ts` redirige a `/entrar` las peticiones sin sesión a
  `/estanteria` y sus subrutas. Además, cada página privada comprueba el usuario por sí misma (defensa en
  profundidad).
- **SEG-07 Sin `user_id` del cliente.** Ningún formulario ni acción acepta `user_id` como entrada. Las
  consultas de update/delete filtran por `id` **y** por `user_id` del usuario autenticado.
- **SEG-08 Errores sin filtraciones.** Los mensajes al usuario no muestran errores crudos de Supabase ni
  trazas; se registran con `console.error` en servidor y al usuario se le muestra un texto genérico en
  español.
- **SEG-09 Redirecciones seguras.** Si se admite un parámetro de retorno tras el login (`next`), solo se
  aceptan rutas internas que empiecen por `/` y no por `//`.

## DB: Base de datos

- **DB-01 Migraciones versionadas.** Todo el SQL está en `supabase/migrations/NNNN_descripcion.sql` y es
  re-ejecutable sin error (`if not exists`, `drop policy if exists`, etc.).
- **DB-02 Prefijo.** Todas las tablas, índices, funciones y políticas usan el prefijo `estanteria_`
  (el proyecto de Supabase es compartido).
- **DB-03 Restricciones coherentes.** Las restricciones `check` del SQL coinciden con los límites del
  esquema zod (longitudes, rangos, valores de enumerados). Las reglas de negocio de FUN-05 existen
  también como `check` en SQL.
- **DB-04 Integridad.** `user_id` es `not null`, tiene `default auth.uid()` y referencia
  `auth.users(id) on delete cascade`. Hay índice por `(user_id, created_at desc)`.

## CAL: Calidad de código

- **CAL-01 TypeScript estricto.** `npm run typecheck` (`tsc --noEmit`) sin errores. Prohibidos `any`,
  `@ts-ignore`, `@ts-expect-error` y `as unknown as`.
- **CAL-02 Lint limpio.** `npm run lint` sin errores ni avisos. Prohibido `eslint-disable`.
- **CAL-03 Sin restos.** Sin `console.log`, `debugger`, código comentado, TODOs ni archivos de la
  plantilla de create-next-app sin usar (por ejemplo, SVGs de `public/` que no se referencian).
- **CAL-04 Tamaño.** Ningún componente o archivo de `src/` supera 200 líneas.
- **CAL-05 Servidor primero.** `"use client"` solo en componentes que usan estado, efectos, eventos o
  hooks del navegador. Las páginas (`page.tsx`) y layouts son Server Components.
- **CAL-06 APIs de Next 16.** Se usa `proxy.ts` (no `middleware.ts`); `params`, `searchParams` y
  `cookies()` se tratan como asíncronos.

## FUN: Funcionalidad (ver docs/ESPECIFICACION.md)

- **FUN-01 Acceso.** Registro, inicio de sesión y cierre de sesión funcionan. Un usuario con sesión que
  visita `/`, `/entrar` o `/registro` es enviado a `/estanteria`.
- **FUN-02 CRUD de libros.** Se puede crear, listar, editar y borrar libros propios. Borrar pide
  confirmación.
- **FUN-03 Filtro y búsqueda.** El listado filtra por estado y busca por título o autor desde la URL
  (`?estado=` y `?q=`), de modo que el filtro sobrevive a recargar la página.
- **FUN-04 Estadísticas.** Se muestran total, leídos, leyendo, pendientes, páginas leídas, valoración
  media de los leídos y leídos este año, calculados con una función pura testeada.
- **FUN-05 Reglas de negocio.** La valoración (1–5) solo puede existir si el estado es `leido`. Al pasar
  a `leido` sin fecha de fin, `finished_at` toma la fecha de hoy. Al salir de `leido`, `rating` y
  `finished_at` quedan a `null`.
- **FUN-06 Cambio rápido de estado.** Desde la tarjeta del listado se puede cambiar el estado sin abrir
  el formulario de edición.

## UX: Experiencia de uso

- **UX-01 Idioma y tono.** Todo el texto visible está en español, sin emojis.
- **UX-02 Formularios accesibles.** Cada campo tiene `<label>` asociado (`htmlFor`/`id`), los errores
  de validación aparecen junto al campo y se conservan los valores escritos tras un error.
- **UX-03 Estados.** Hay estado vacío (sin libros), sin resultados (búsqueda o filtro), envío en curso
  (botón deshabilitado con texto de progreso) y página de error (`error.tsx`) y `not-found.tsx` en la
  zona privada.
- **UX-04 Responsive.** El diseño funciona a 360 px de ancho sin scroll horizontal.
- **UX-05 Accesibilidad básica.** El foco es visible, el `<html lang="es">` está declarado, los botones
  que solo tienen icono llevan `aria-label` y cada página tiene `<title>` propio vía `metadata`.

## TEST: Pruebas

- **TEST-01 Scripts.** `package.json` define `lint`, `typecheck`, `test` (`vitest run`), `build`,
  `check` (los cuatro anteriores en ese orden, parando al primer fallo) y `test:rls`.
- **TEST-02 Tests unitarios.** Hay tests para todos los esquemas zod (casos válidos e inválidos) y para
  la lógica de `src/lib/books/` (estadísticas y reglas de FUN-05). `npm test` pasa.
- **TEST-03 Test de RLS.** `scripts/test-rls.mjs` (lanzado con `npm run test:rls`, que carga
  `.env.local`) inicia sesión como usuario A y como usuario B con la clave publicable y verifica que:
  A crea un libro; B no lo ve al listar; B no puede actualizarlo ni borrarlo (el libro sigue intacto);
  un cliente anónimo no lee nada; A no puede insertar un libro con el `user_id` de B; y una valoración
  con estado distinto de `leido` es rechazada por la base de datos. Limpia lo que crea y termina con
  código distinto de 0 si algo falla.

---

## Comprobaciones mecánicas (las ejecuta testing)

```bash
# SEG-01: secretos en archivos versionados
git ls-files -co --exclude-standard | grep -v '^.env' | xargs grep -nE 'sb_secret_|sb_publishable_|eyJhbGci' 2>/dev/null
# SEG-02: la clave secreta solo en admin.ts
grep -rn 'SUPABASE_SECRET_KEY' src | grep -v 'src/lib/supabase/admin.ts'
# SEG-04: getSession no decide permisos
grep -rn 'getSession' src
# CAL-01 / CAL-02 / CAL-03
grep -rnE ': any\b|<any>|as any|@ts-ignore|@ts-expect-error|as unknown as|eslint-disable|console\.log|debugger|TODO' src
# CAL-04: archivos de más de 200 líneas
find src -name '*.ts*' -exec wc -l {} + | awk '$1 > 200 && $2 != "total"'
# CAL-06
test ! -e src/middleware.ts && test -e src/proxy.ts
# UX-01: emojis
grep -rnP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}]' src
```

Cada comando debe salir vacío (o, en CAL-06, con código 0).
