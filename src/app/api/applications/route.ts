import { neon } from "@neondatabase/serverless";
import { isApplicationInput, validateApplication } from "@/lib/application";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }
  const body = await request.json().catch(() => null);
  if (typeof body?.id !== "string" || !uuid.test(body.id) || !isApplicationInput(body.application)) {
    return new Response(null, { status: 400 });
  }

  const result = validateApplication(body.application);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 422 });

  const url = process.env.DATABASE_URL;
  if (!url) return new Response(null, { status: 503 });

  try {
    const sql = neon(url, { fetchOptions: { signal: AbortSignal.timeout(12000) } });
    const payload = JSON.stringify(result.value);
    // A lost response can lead to a retry. Only acknowledge the same ID and answers.
    const [, , rows] = await sql.transaction([
      sql`CREATE TABLE IF NOT EXISTS public.funding_network_applications (
        id uuid PRIMARY KEY,
        submitted_at timestamptz NOT NULL DEFAULT now(),
        application jsonb NOT NULL
      )`,
      sql`INSERT INTO public.funding_network_applications (id, application)
          VALUES (${body.id}, ${payload}::jsonb) ON CONFLICT (id) DO NOTHING`,
      sql`SELECT id FROM public.funding_network_applications
          WHERE id = ${body.id} AND application = ${payload}::jsonb`,
    ]);
    if (!rows.length) return new Response(null, { status: 409 });
    return Response.json({ id: rows[0].id });
  } catch {
    console.error("Application database write could not be confirmed.");
    return new Response(null, { status: 503 });
  }
}
