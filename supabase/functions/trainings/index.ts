import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
};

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
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method === "GET") {
    const { data, error } = await supabaseAdmin
      .from("trainings")
      .select("*")
      .order("date", { ascending: true });
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify(data), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  const auth = await requireAdmin(req);
  if (!auth.ok) {
    const status = auth.error === "Unauthorized" ? 401 : 403;
    return new Response(JSON.stringify({ error: auth.error }), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  if (req.method === "POST") {
    const body = await req.json().catch(() => null) as any;
    if (!body?.title || !body?.date) {
      return new Response(JSON.stringify({ error: "title and date required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    }
    const payload = {
      title: String(body.title),
      description: body.description ?? null,
      date: String(body.date),
      location: body.location ?? null,
    };
    const { data, error } = await supabaseAdmin.from("trainings").insert(payload).select("*").single();
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify(data), { status: 201, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  if (req.method === "PUT") {
    const body = await req.json().catch(() => null) as any;
    const id = body?.id;
    if (!id) return new Response(JSON.stringify({ error: "id required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    const patch: Record<string, unknown> = {};
    if (body.title !== undefined) patch.title = body.title;
    if (body.description !== undefined) patch.description = body.description;
    if (body.date !== undefined) patch.date = body.date;
    if (body.location !== undefined) patch.location = body.location;
    const { data, error } = await supabaseAdmin.from("trainings").update(patch).eq("id", id).select("*").single();
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify(data), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  if (req.method === "DELETE") {
    const id = url.searchParams.get("id");
    if (!id) return new Response(JSON.stringify({ error: "id required" }), { status: 400, headers: { "Content-Type": "application/json" } });
    const { error } = await supabaseAdmin.from("trainings").delete().eq("id", id);
    if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    return new Response(JSON.stringify({ success: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }

  return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
});


