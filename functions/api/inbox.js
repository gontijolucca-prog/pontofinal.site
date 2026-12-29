// Inbox privado do pontofinal.site.
//
// POST /api/inbox  { "password": "..." }
//
// - Valida a palavra-passe no servidor (env INBOX_PASS, por omissão "lucca").
// - Entra no Firebase como conta de leitura (INBOX_EMAIL / INBOX_AUTH_PASS,
//   guardados como secrets do Cloudflare Pages — nunca chegam ao browser).
// - Lê a coleção `submissions` via Firestore REST (runQuery) e devolve JSON.
//
// A conta inbox@pontofinal.site só tem permissão de leitura em `submissions`
// (ver firestore.rules: isInboxReader). Não lê CRM nem apaga nada.

const PROJECT = "gen-lang-client-0160516758";
const DATABASE = "ai-studio-c2f1c8b0-fd03-4893-bbde-168a6e0263bc";
const API_KEY = "AIzaSyC9ovJIMLThAMXUyGWxYtK8WEqvMc8-T0M";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

function sameSecret(a, b) {
  const x = new TextEncoder().encode(String(a ?? ""));
  const y = new TextEncoder().encode(String(b ?? ""));
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function decodeValue(v) {
  if (!v || typeof v !== "object") return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(decodeValue);
  if ("mapValue" in v) {
    const out = {};
    for (const [k, val] of Object.entries(v.mapValue.fields || {})) out[k] = decodeValue(val);
    return out;
  }
  return null;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }

  const expected = env.INBOX_PASS || "lucca";
  if (!sameSecret(body && body.password, expected)) {
    return json({ ok: false, error: "bad_password" }, 401);
  }

  if (!env.INBOX_AUTH_PASS) {
    return json({ ok: false, error: "missing_inbox_credentials" }, 500);
  }

  const email = env.INBOX_EMAIL || "inbox@pontofinal.site";

  // 1) Entrar no Firebase como conta de leitura do inbox
  let idToken;
  try {
    const res = await fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // A chave web do Firebase está restrita por referrer ao domínio do site.
          Referer: "https://pontofinal.site/",
          Origin: "https://pontofinal.site",
        },
        body: JSON.stringify({ email, password: env.INBOX_AUTH_PASS, returnSecureToken: true }),
      }
    );
    const data = await res.json();
    if (!res.ok || !data.idToken) {
      console.error("inbox signin failed", res.status, data && data.error && data.error.message);
      return json({ ok: false, error: "inbox_signin_failed" }, 502);
    }
    idToken = data.idToken;
  } catch {
    return json({ ok: false, error: "inbox_signin_unreachable" }, 502);
  }

  // 2) Ler as submissões (ordenadas por data, mais recentes primeiro)
  let rows;
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/${DATABASE}/documents:runQuery`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + idToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          structuredQuery: {
            from: [{ collectionId: "submissions" }],
            orderBy: [{ field: { fieldPath: "date" }, direction: "DESCENDING" }],
            limit: 500,
          },
        }),
      }
    );
    if (!res.ok) {
      return json({ ok: false, error: "firestore_read_failed" }, 502);
    }
    rows = await res.json();
  } catch {
    return json({ ok: false, error: "firestore_unreachable" }, 502);
  }

  const items = [];
  for (const row of Array.isArray(rows) ? rows : []) {
    if (!row || !row.document) continue; // runQuery devolve linhas vazias quando não há resultados
    const doc = row.document;
    const fields = {};
    for (const [k, v] of Object.entries(doc.fields || {})) fields[k] = decodeValue(v);
    items.push({
      id: String(doc.name || "").split("/").pop() || "",
      date: fields.date || "",
      plano_interesse: fields.plano_interesse || "",
      nome_empresa: fields.nome_empresa || "",
      contacto_metodo: fields.contacto_metodo || "",
      contacto_valor: fields.contacto_valor || fields.telefone || "",
      descricao: fields.descricao || "",
      agente_interesse: fields.agente_interesse || "",
    });
  }

  items.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  return json({ ok: true, count: items.length, items });
}
