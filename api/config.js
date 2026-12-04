// Dice a la página si el servidor está configurado y si pide clave de acceso. No revela secretos.
export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({
    configurado: Boolean(process.env.ANTHROPIC_API_KEY),
    pideClave: Boolean(process.env.APP_PASSWORD),
    modelo: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
  }));
}
