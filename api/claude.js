// PTSCheck · puente entre la página y la API de Claude (Anthropic).
// La clave de la API vive solo aquí, en el servidor. El navegador nunca la ve.
// Devuelve el texto de Claude en streaming y termina con la marca «<<<FIN:motivo>>>».

const API_URL = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com') + '/v1/messages';
const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const MAX_OUT = Number(process.env.MAX_OUTPUT_TOKENS || 32000);
const MAX_PROMPT_CHARS = 400000;

function readJson(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 6e6) { reject(new Error('Solicitud demasiado grande')); req.destroy(); } });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end('Método no permitido'); }

  const pass = process.env.APP_PASSWORD;
  if (pass && req.headers['x-app-password'] !== pass) {
    res.statusCode = 401; res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: 'Clave de acceso incorrecta.' }));
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    res.statusCode = 500; res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: 'Falta configurar ANTHROPIC_API_KEY en el servidor.' }));
  }

  let body;
  try { body = await readJson(req); } catch (e) {
    res.statusCode = 400; return res.end(JSON.stringify({ error: 'Solicitud inválida.' }));
  }
  const prompt = String(body.prompt || '');
  if (!prompt || prompt.length > MAX_PROMPT_CHARS) {
    res.statusCode = 400; res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: `El texto enviado está vacío o supera ${MAX_PROMPT_CHARS.toLocaleString('es-CL')} caracteres.` }));
  }
  const maxTokens = Math.max(1000, Math.min(Number(body.maxTokens) || 16000, MAX_OUT));

  let upstream;
  try {
    upstream = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, stream: true, messages: [{ role: 'user', content: prompt }] }),
    });
  } catch (e) {
    res.statusCode = 502; res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.end(JSON.stringify({ error: 'No se pudo conectar con la API de Claude.' }));
  }

  if (!upstream.ok || !upstream.body) {
    let detail = '';
    try { const j = await upstream.json(); detail = (j.error && j.error.message) || ''; } catch (_) {}
    res.statusCode = upstream.status === 429 ? 429 : 502;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const msg = upstream.status === 429 ? 'Se alcanzó el límite de uso de la API. Espera un momento y vuelve a intentar.'
      : upstream.status === 401 ? 'La clave de la API de Anthropic no es válida.'
      : `La API de Claude respondió con error ${upstream.status}. ${detail}`;
    return res.end(JSON.stringify({ error: msg }));
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Accel-Buffering', 'no');

  const decoder = new TextDecoder();
  let buf = '', stop = 'end_turn';
  try {
    for await (const chunk of upstream.body) {
      buf += decoder.decode(chunk, { stream: true });
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
        if (!line.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(line.slice(5)); } catch (_) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') res.write(ev.delta.text);
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') stop = 'error:' + ((ev.error && ev.error.message) || 'desconocido');
      }
    }
  } catch (e) { stop = 'error:conexión interrumpida'; }
  res.end(`\n<<<FIN:${stop}>>>`);
}
