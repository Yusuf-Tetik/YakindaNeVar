import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseAdmin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

async function requireAdmin(req: Request) {
  const authHeader = req.headers.get("Authorization") ?? "";
  const supabaseAuth = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );
  const { data: userData } = await supabaseAuth.auth.getUser();
  const user = userData?.user;
  if (!user) return { ok: false, error: "Unauthorized" } as const;
  let role: string | undefined = (user as any)?.app_metadata?.role || (user as any)?.user_metadata?.role;
  if (!role) {
    const { data: u } = await supabaseAdmin.from("users").select("role").eq("id", user.id).single();
    role = (u as any)?.role;
  }
  if (role !== "admin") return { ok: false, error: "Forbidden" } as const;
  return { ok: true } as const;
}

serve(async (req) => {
  const url = new URL(req.url);
  if (req.method === "GET") {
    const { data, error } = await supabaseAdmin
      .from("events")
      .select("*")
      .order("start_date", { ascending: true });
    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  }

  // For write operations, require admin
  const auth = await requireAdmin(req);
  if (!auth.ok) {
    const status = auth.error === "Unauthorized" ? 401 : 403;
    return new Response(JSON.stringify({ error: auth.error }), { status, headers: { "Content-Type": "application/json" } });
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => null) as any;
    if (!body?.title || !body?.startDate) {
      return new Response(JSON.stringify({ error: "title and startDate required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const payload = {
      title: String(body.title),
      description: body.description ?? null,
      start_date: String(body.startDate),
      end_date: body.endDate ?? null,
      location: body.location ?? null,
    };
    const { data, error } = await supabaseAdmin.from("events").insert(payload).select("*").single();
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
    return new Response(JSON.stringify(data), { status: 201, headers: { "Content-Type": "application/json" } });
  }

  if (req.method === "PUT") {
    const body = await req.json().catch(() => null) as any;
    const id = body?.id;
    if (!id) return new Response(JSON.stringify({ error: "id required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    const patch: Record<string, unknown> = {};
    if (body.title !== undefined) patch.title = body.title;
    if (body.description !== undefined) patch.description = body.description;
    if (body.startDate !== undefined) patch.start_date = body.startDate;
    if (body.endDate !== undefined) patch.end_date = body.endDate;
    if (body.location !== undefined) patch.location = body.location;
    const { data, error } = await supabaseAdmin.from("events").update(patch).eq("id", id).select("*").single();
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
    return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  }

  if (req.method === "DELETE") {
    const id = url.searchParams.get("id");
    if (!id) return new Response(JSON.stringify({ error: "id required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    const { error } = await supabaseAdmin.from("events").delete().eq("id", id);
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { "Content-Type": "application/json" } });
    return new Response(JSON.stringify({ success: true }), { headers: { "Content-Type": "application/json" } });
  }

  return new Response("Method Not Allowed", { status: 405 });
});
