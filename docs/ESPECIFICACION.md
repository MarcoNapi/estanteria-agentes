# Especificación: Estantería

Estantería es un registro personal de lecturas. Cada persona apunta los libros que quiere leer, los que
está leyendo y los que ha terminado, les da una valoración y ve sus estadísticas de lectura.

## Usuarios y acceso

- Alta con correo y contraseña (mínimo 8 caracteres). La cuenta queda confirmada al momento: el alta se
  hace en servidor con la API de administración de Supabase (`auth.admin.createUser` con
  `email_confirm: true`) y después se inicia sesión con el cliente normal. Si el correo ya existe, se
  muestra "Ya existe una cuenta con ese correo".
- Inicio de sesión con correo y contraseña. Credenciales erróneas: "Correo o contraseña incorrectos".
- Cierre de sesión desde la cabecera de la zona privada.

## Páginas

| Ruta | Acceso | Contenido |
|---|---|---|
| `/` | pública | Portada: qué es Estantería, tres ventajas y botones "Crear cuenta" y "Entrar". |
| `/entrar` | pública | Formulario de inicio de sesión. Enlace a registro. |
| `/registro` | pública | Formulario de alta. Enlace a entrar. |
| `/estanteria` | privada | Estadísticas, buscador, filtros por estado, botón "Añadir libro" y listado de tarjetas. |
| `/estanteria/nuevo` | privada | Formulario para añadir un libro. |
| `/estanteria/[id]` | privada | Formulario para editar el libro y botón de borrar con confirmación. |

## Modelo de datos

Tabla `public.estanteria_books`:

| Columna | Tipo | Reglas |
|---|---|---|
| `id` | uuid | PK, `gen_random_uuid()` |
| `user_id` | uuid | not null, `default auth.uid()`, FK `auth.users` on delete cascade |
| `title` | text | 1–200 caracteres, tras recortar espacios |
| `author` | text | 1–120 caracteres |
| `status` | text | `pendiente` \| `leyendo` \| `leido`, por defecto `pendiente` |
| `rating` | smallint | null o 1–5; solo si `status = 'leido'` |
| `pages` | integer | null o 1–20000 |
| `notes` | text | null o hasta 2000 caracteres |
| `finished_at` | date | null; solo si `status = 'leido'` |
| `created_at` | timestamptz | `now()` |
| `updated_at` | timestamptz | `now()`, actualizado por trigger |

## Listado `/estanteria`

- Filtros por estado como pestañas o enlaces: Todos, Pendientes, Leyendo, Leídos (`?estado=`).
- Buscador por título o autor (`?q=`, sin distinguir mayúsculas). Todo carácter del usuario se busca
  literalmente. PostgREST convierte `*` en comodín dentro de `ilike` y no permite escaparlo, así que se
  usa `imatch` con el texto escapado como expresión regular literal (cambio decidido en la ronda 2).
- Orden: más recientes primero.
- Cada tarjeta muestra título, autor, estado, páginas, valoración (como "4/5" o estrellas accesibles con
  texto alternativo) y fecha de fin si existe. Tiene un selector de cambio rápido de estado y un enlace
  a editar.
- Estado vacío: "Tu estantería está vacía" con un botón para añadir el primer libro.
- Sin resultados: "No hay libros que coincidan" con un enlace para quitar filtros.

## Estadísticas

Total, leídos, leyendo, pendientes, páginas leídas (suma de `pages` de los leídos), valoración media de
los leídos con valoración (un decimal, o "—" si no hay) y leídos este año (por `finished_at`).

## Diseño

Ambiente de biblioteca: fondo papel crema, texto tinta oscura y un acento verde botella. Tipografía con
serif para títulos (por ejemplo, Fraunces o Literata vía `next/font/google`) y sans para el cuerpo.
Tarjetas con borde fino, sin sombras exageradas y sin emojis.
