/* v2.632 ทางด่วนฐานข้อมูล: อ่าน/เขียนเอกสารเดียวผ่าน REST ตรงๆ ไม่ต่อคิวกับตัวฟังของ SDK (คิวค้าง = กดแล้วรอ 9 วินาทีหรือเงียบ) • ใช้โทเคนเดิม กฎฐานข้อมูลเดิมบังคับครบ อ่าน 1 ครั้งเท่ากัน
   ใช้เฉพาะปุ่มที่ผู้ใช้กดแล้วรอผล ห้ามใช้ดึงเป็นรอบ • rwFs.get(path) → ข้อมูล หรือ null • rwFs.set(path, obj) • rwFs.del(path) • ผิดพลาด: err.code แบบเดียวกับ SDK • ตรวจ: tick_check */
(function () {
  if (window.rwFs) return; var W = window;
  function enc(v) { if (v === null) return { nullValue: null }; if (typeof v === 'string') return { stringValue: v }; if (typeof v === 'boolean') return { booleanValue: v }; if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }; if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } }; var f = {}; Object.keys(v).forEach(function (k) { if (v[k] !== undefined) f[k] = enc(v[k]); }); return { mapValue: { fields: f } }; }
  function dec(v) { if ('integerValue' in v) return +v.integerValue; if ('mapValue' in v) return obj(v.mapValue.fields); if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec); if ('nullValue' in v) return null; if ('timestampValue' in v) return Date.parse(v.timestampValue); return v[Object.keys(v)[0]]; }
  function obj(f) { var o = {}; Object.keys(f || {}).forEach(function (k) { o[k] = dec(f[k]); }); return o; }
  async function req(m, path, body) {
    var C = W.YukoCloud, id = C && C.app && C.app.options && C.app.options.projectId; if (!id || !C.user) throw Object.assign(new Error('auth'), { code: 'unauthenticated' });
    var ctl = W.AbortController ? new AbortController() : null, t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    try {
      var r = await fetch('https://firestore.googleapis.com/v1/projects/' + id + '/databases/(default)/documents/' + path.split('/').map(encodeURIComponent).join('/'), { method: m, signal: ctl ? ctl.signal : undefined, headers: Object.assign({ Authorization: 'Bearer ' + await C.user.getIdToken() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined });
      if (r.status === 404 && m === 'GET') return null; if (!r.ok) { if (r.status === 429 && W.rwQuota) W.rwQuota.hit(); throw Object.assign(new Error('fs ' + r.status), { code: { 401: 'unauthenticated', 403: 'permission-denied', 429: 'resource-exhausted' }[r.status] || 'unavailable' }); } return await r.json();
    } finally { clearTimeout(t); }
  }
  W.rwFs = { get: async function (p) { var j = await req('GET', p); return j ? obj(j.fields) : null; }, set: function (p, o) { return req('PATCH', p, { fields: enc(o).mapValue.fields }).then(function (r) { if (W.rwBump) W.rwBump.mark(p); return r; }); }, del: function (p) { return req('DELETE', p).then(function (r) { if (W.rwBump) W.rwBump.mark(p); return r; }); } };
})();
