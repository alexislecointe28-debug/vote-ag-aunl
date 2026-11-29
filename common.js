// Configuration Supabase (clé publique : les droits sont gérés par les fonctions SQL)
const SB_URL = 'https://kiyhjgikyjduyupnubuc.supabase.co';
const SB_KEY = 'sb_publishable_VzHiBH0KcoJCOoPerdK0lA_baD53pYY';

async function rpc(fn, args = {}) {
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const txt = await r.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!r.ok) {
    const msg = (data && (data.message || data.hint)) || `Erreur ${r.status}`;
    throw new Error(msg);
  }
  return data;
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function store(kind) {
  const s = kind === 'session' ? window.sessionStorage : window.localStorage;
  return {
    get(k, def) { try { const v = s.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { try { s.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { s.removeItem(k); } catch (e) {} },
  };
}

function barres(resultats, total) {
  const max = Math.max(1, ...resultats.map(r => r.voix));
  return resultats.map(r => {
    const pct = total ? Math.round((r.voix / total) * 1000) / 10 : 0;
    return `<div class="res"><div class="res-l"><span>${esc(r.choix)}</span><b>${r.voix} voix${total ? ` · ${pct} %` : ''}</b></div>
      <div class="res-b"><div style="width:${(r.voix / max) * 100}%"></div></div></div>`;
  }).join('');
}
