# Estantería

**App en producción:** https://estanteria-agentes.vercel.app

Estantería es un registro personal de lecturas. Cada persona apunta los libros que quiere leer, los que
está leyendo y los que ha terminado, les da una valoración y consulta sus estadísticas: total de libros,
leídos, leyendo, pendientes, páginas leídas, valoración media y leídos este año.

Está hecha con Next.js 16 (App Router, Cache Components), React 19, TypeScript estricto, Tailwind CSS 4,
Supabase (Auth y Postgres con RLS) y zod.

## Qué hace

| Ruta | Acceso | Contenido |
|---|---|---|
| `/` | pública | Portada con las ventajas y los accesos a crear cuenta y entrar. |
| `/entrar` | pública | Inicio de sesión. Admite `?next=` con rutas internas. |
| `/registro` | pública | Alta con correo y contraseña. La cuenta queda confirmada al momento. |
| `/estanteria` | privada | Estadísticas, filtros por estado (`?estado=`), buscador (`?q=`) y tarjetas de libros con cambio rápido de estado. |
| `/estanteria/nuevo` | privada | Formulario para añadir un libro. |
| `/estanteria/[id]` | privada | Edición del libro y borrado con confirmación. |

Reglas de negocio: la valoración (1 a 5) y la fecha de fin solo existen en libros leídos; al marcar un
libro como leído sin fecha de fin se pone la de hoy, y al sacarlo de leídos se borran ambas. Estas reglas
viven en `src/lib/books/rules.ts` (con tests) y también como restricciones `check` en la base de datos.

## Cómo se ha construido: el equipo de agentes

El proyecto se desarrolla con tres agentes de Claude Code que trabajan en bucle:

- **Orquestador** ([CLAUDE.md](CLAUDE.md)): planifica, reparte tareas, aplica las migraciones en
  Supabase, gestiona secretos, hace los commits y despliega. No escribe código de la aplicación.
- **develop** ([.claude/agents/develop.md](.claude/agents/develop.md)): programa la aplicación siguiendo
  su guía y las directrices.
- **testing** ([.claude/agents/testing.md](.claude/agents/testing.md)): audita cada entrega de develop
  y devuelve `APROBADO` o `RECHAZADO` con la lista de fallos.

El contrato entre develop y testing es [docs/DIRECTRICES.md](docs/DIRECTRICES.md): reglas de seguridad,
base de datos, calidad, funcionalidad, experiencia de uso y pruebas, cada una con un ID. Lo que hay que
construir está en [docs/ESPECIFICACION.md](docs/ESPECIFICACION.md) y cada ronda develop → testing queda
anotada en [docs/REGISTRO-AGENTES.md](docs/REGISTRO-AGENTES.md).

## Puesta en marcha

Requisitos: Node.js 22 o superior (hay un `.nvmrc`) y un proyecto de Supabase.

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Copia `.env.example` a `.env.local` y rellena los valores de tu proyecto de Supabase:

   | Variable | Uso |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave publicable (sujeta a RLS) |
   | `SUPABASE_SECRET_KEY` | Clave secreta, solo en servidor, para dar de alta usuarios |
   | `TEST_USER_*` | Dos usuarios confirmados para `npm run test:rls` (solo en local) |

3. Aplica la migración `supabase/migrations/0001_estanteria_books.sql` en tu proyecto (por ejemplo,
   desde el editor SQL de Supabase). Crea la tabla `estanteria_books` con sus restricciones, el trigger
   de `updated_at`, las políticas RLS y los permisos.

4. Arranca el servidor de desarrollo y abre http://localhost:3000:

   ```bash
   npm run dev
   ```

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run lint` | ESLint sin errores ni avisos |
| `npm run typecheck` | Genera los tipos de rutas y ejecuta `tsc --noEmit` |
| `npm test` | Tests unitarios con Vitest (esquemas zod y lógica de `src/lib/books`) |
| `npm run build` | Build de producción |
| `npm run check` | Los cuatro anteriores en orden, parando al primer fallo |
| `npm run test:rls` | Verifica contra Supabase real que un usuario no puede leer ni tocar los libros de otro |

## Estructura

```
src/
  app/                    rutas (Server Components) y Server Actions (actions.ts)
    (auth)/entrar/        inicio de sesión
    (auth)/registro/      alta
    estanteria/           zona privada: listado, nuevo y [id]
  components/             componentes de interfaz
  lib/
    supabase/             clientes de servidor, proxy y admin (server-only)
    validation/           esquemas zod compartidos
    books/                lógica pura: reglas, estadísticas, fechas y búsqueda
    data/                 consultas a Supabase (server-only)
  proxy.ts                refresca la sesión y protege /estanteria
supabase/migrations/      SQL versionado
scripts/test-rls.mjs      verificación de RLS
```
