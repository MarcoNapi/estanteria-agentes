// Verificación de RLS contra Supabase real (TEST-03).
// Uso: npm run test:rls (carga .env.local con node --env-file).
// Solo usa la clave publicable: todo lo que comprueba pasa por las políticas RLS.

import { createClient } from "@supabase/supabase-js";

const TABLE = "estanteria_books";
const REQUIRED = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "TEST_USER_A_EMAIL",
  "TEST_USER_A_PASSWORD",
  "TEST_USER_B_EMAIL",
  "TEST_USER_B_PASSWORD",
];

const missing = REQUIRED.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Faltan variables de entorno: ${missing.join(", ")}`);
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const newClient = () =>
  createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

let failures = 0;
const created = [];

function check(name, ok, detail) {
  if (ok) {
    console.info(`  OK     ${name}`);
  } else {
    failures += 1;
    console.error(`  FALLO  ${name}${detail ? `: ${detail}` : ""}`);
  }
}

function describeError(error) {
  return error ? `${error.code ?? "sin código"} ${error.message}` : "sin error";
}

async function signIn(label, email, password) {
  const client = newClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    throw new Error(`No se pudo iniciar sesión como usuario ${label}: ${describeError(error)}`);
  }
  return { client, user: data.user };
}

async function readAsOwner(clientA, id) {
  const { data, error } = await clientA.from(TABLE).select("id, title").eq("id", id).maybeSingle();
  if (error) throw new Error(`A no puede leer su propio libro: ${describeError(error)}`);
  return data;
}

async function run() {
  console.info("Test de RLS sobre public.estanteria_books");
  const a = await signIn("A", process.env.TEST_USER_A_EMAIL, process.env.TEST_USER_A_PASSWORD);
  const b = await signIn("B", process.env.TEST_USER_B_EMAIL, process.env.TEST_USER_B_PASSWORD);
  const title = `RLS prueba ${Date.now()}`;

  try {
    // 1. A crea un libro (user_id lo pone la base de datos)
    const insert = await a.client
      .from(TABLE)
      .insert({ title, author: "Script de verificación" })
      .select("id, user_id, status")
      .single();
    check("A crea un libro", !insert.error && insert.data?.user_id === a.user.id, describeError(insert.error));
    if (insert.error || !insert.data) {
      throw new Error("Sin libro de A no se pueden hacer el resto de comprobaciones");
    }
    const bookId = insert.data.id;
    created.push(bookId);

    // 2. B no lo ve al listar
    const listB = await b.client.from(TABLE).select("id");
    check(
      "B no ve el libro de A al listar",
      !listB.error && !listB.data.some((row) => row.id === bookId),
      describeError(listB.error),
    );
    const byIdB = await b.client.from(TABLE).select("id").eq("id", bookId);
    check("B no obtiene el libro de A por id", !byIdB.error && byIdB.data.length === 0, describeError(byIdB.error));

    // 3. B no puede actualizarlo
    const updateB = await b.client.from(TABLE).update({ title: "Modificado por B" }).eq("id", bookId).select("id");
    const afterUpdate = await readAsOwner(a.client, bookId);
    check(
      "B no puede actualizar el libro de A",
      (updateB.error || updateB.data.length === 0) && afterUpdate?.title === title,
      `título actual: ${afterUpdate?.title}`,
    );

    // 4. B no puede borrarlo
    const deleteB = await b.client.from(TABLE).delete().eq("id", bookId).select("id");
    const afterDelete = await readAsOwner(a.client, bookId);
    check(
      "B no puede borrar el libro de A",
      (deleteB.error || deleteB.data.length === 0) && afterDelete !== null,
      afterDelete ? undefined : "el libro ha desaparecido",
    );

    // 5. Un cliente anónimo no lee nada
    const anon = await newClient().from(TABLE).select("id");
    check(
      "Un cliente anónimo no lee ningún libro",
      Boolean(anon.error) || anon.data.length === 0,
      `filas leídas: ${anon.data?.length}`,
    );

    // 6. A no puede insertar un libro con el user_id de B
    const spoof = await a.client
      .from(TABLE)
      .insert({ title: `${title} suplantado`, author: "Script", user_id: b.user.id })
      .select("id");
    if (spoof.data) created.push(...spoof.data.map((row) => row.id));
    check("A no puede insertar con el user_id de B", Boolean(spoof.error), "la base de datos lo ha aceptado");

    // 7. La base de datos rechaza una valoración sin estado leido
    const badRating = await a.client
      .from(TABLE)
      .insert({ title: `${title} valoración`, author: "Script", status: "pendiente", rating: 4 })
      .select("id");
    if (badRating.data) created.push(...badRating.data.map((row) => row.id));
    check(
      "La base de datos rechaza valoración con estado distinto de leido",
      badRating.error?.code === "23514",
      describeError(badRating.error),
    );

    // 8. Control positivo: A sí puede marcarlo como leído con valoración
    const updateA = await a.client
      .from(TABLE)
      .update({ status: "leido", rating: 5, finished_at: "2026-01-15" })
      .eq("id", bookId)
      .select("id, updated_at");
    check("A puede actualizar su libro", !updateA.error && updateA.data.length === 1, describeError(updateA.error));
  } finally {
    if (created.length > 0) {
      const cleanup = await a.client.from(TABLE).delete().in("id", created).select("id");
      check("Limpieza de los libros de prueba", !cleanup.error, describeError(cleanup.error));
    }
    await Promise.all([a.client.auth.signOut(), b.client.auth.signOut()]);
  }
}

try {
  await run();
} catch (error) {
  failures += 1;
  console.error(`  FALLO  ${error instanceof Error ? error.message : String(error)}`);
}

if (failures > 0) {
  console.error(`\n${failures} comprobación(es) fallida(s).`);
  process.exit(1);
}
console.info("\nTodas las comprobaciones de RLS han pasado.");
