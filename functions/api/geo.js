// /api/geo — país do visitante (edge da Cloudflare) + idioma preferido do header.
// Usado pelo site para escolher o idioma inicial quando o browser não tem um
// idioma suportado (pt/en/de/fr/es). Sem dados pessoais; nada é guardado.

export async function onRequestGet(context) {
  const { request } = context;
  const cf = request.cf || {};
  const country = typeof cf.country === "string" ? cf.country : null;
  const accept = request.headers.get("Accept-Language") || "";
  const language = accept.split(",")[0]?.trim().split("-")[0]?.toLowerCase().slice(0, 12) || null;

  return new Response(JSON.stringify({ country, language }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, max-age=300",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function onRequestPost(context) {
  return onRequestGet(context);
}
