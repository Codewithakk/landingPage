import { validateContact } from '../shared/validateContact.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    return send(res, { ok: false, error: 'Method not allowed' });
  }
  const body = typeof req.body === 'object' && req.body ? req.body : await readJson(req);
  const { ok, errors, value, spam } = validateContact(body);
  if (spam) return send(res, { ok: true });
  if (!ok) { res.statusCode = 400; return send(res, { ok: false, errors }); }

  const hook = process.env.CONTACT_WEBHOOK_URL;
  try {
    if (hook) {
      const r = await fetch(hook, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...value, source: 'prayaholding.com homepage', at: new Date().toISOString() }),
      });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } else {
      console.log('[contact] enquiry', { ...value, at: new Date().toISOString() });
    }
    return send(res, { ok: true });
  } catch (err) {
    console.error('[contact] failed', err);
    res.statusCode = 502;
    return send(res, { ok: false, error: 'Could not deliver the message.' });
  }
}

function send(res, data) {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
}

function readJson(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (c) => { raw += c; if (raw.length > 20000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}
