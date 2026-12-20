p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
old_start="""        (pos) => {
          activeFeedCheckin = `พิกัด ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
          const inp = document.getElementById('feedCheckinInput'); if (inp) inp.value = activeFeedCheckin;
          renderFeedMetaChips();
          showToast('เช็กอินตำแหน่ง GPS เรียบร้อยค่ะ 📍', 'success');
        },"""
new="""        (pos) => { if (window.rwPlacePick) window.rwPlacePick(pos.coords.latitude, pos.coords.longitude, function (name) { activeFeedCheckin = name; const inp = document.getElementById('feedCheckinInput'); if (inp) inp.value = name; renderFeedMetaChips(); showToast('เช็กอิน ' + name + ' 📍', 'success'); }); },"""
rep(old_start,new)
mod = r"""    // ===== v2.240 เช็กอิน: ค้นชื่อสถานที่ใกล้ตัวจาก OpenStreetMap (Overpass + Nominatim) ให้เลือกชื่อ =====
    (function () {
      function dist(a, b, c, d) { const R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r * Math.cos(a * r); return Math.sqrt(x * x + y * y) * R; }
      function tmo(ms) { const c = new AbortController(); setTimeout(function () { c.abort(); }, ms); return c.signal; }
      async function nearby(lat, lon) {
        const q = '[out:json][timeout:8];nwr(around:250,' + lat + ',' + lon + ')[name][~"^(amenity|shop|tourism|leisure|historic|office)$"~"."];out center 60;';
        const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(q), signal: tmo(9000) });
        const j = await r.json(); const seen = {}, out = [];
        (j.elements || []).forEach(function (e) {
          const t = e.tags || {}; const nm = t['name:th'] || t.name; if (!nm || seen[nm]) return; seen[nm] = 1;
          const la = e.lat != null ? e.lat : (e.center && e.center.lat), lo = e.lon != null ? e.lon : (e.center && e.center.lon);
          out.push({ n: nm, d: la != null ? dist(lat, lon, la, lo) : 999 });
        });
        return out.sort(function (a, b) { return a.d - b.d; }).slice(0, 8);
      }
      async function area(lat, lon) {
        const r = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&accept-language=th&lat=' + lat + '&lon=' + lon, { signal: tmo(8000) });
        const j = await r.json(); const a = j.address || {};
        const parts = [a.suburb || a.neighbourhood || a.village || a.quarter, a.city_district || a.district || a.county, a.city || a.town || a.state].filter(Boolean);
        return { name: j.name || '', area: parts.filter(function (v, i, arr) { return arr.indexOf(v) === i; }).join(' · ') };
      }
      window.rwPlacePick = async function (lat, lon, done) {
        showToast('กำลังหาสถานที่ใกล้คุณ…', 'info');
        const [pl, ar] = await Promise.all([nearby(lat, lon).catch(function () { return []; }), area(lat, lon).catch(function () { return { name: '', area: '' }; })]);
        const old = document.getElementById('rwPlSheet'); if (old) old.remove();
        const w = document.createElement('div'); w.id = 'rwPlSheet'; w.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,.7);display:flex;align-items:flex-end;justify-content:center';
        const tail = ar.area ? ' — ' + ar.area : '';
        const items = pl.map(function (x) { return [x.n + tail, x.n, Math.round(x.d) + ' ม.']; });
        if (ar.area) items.push([ar.area, ar.area, 'ย่านนี้']);
        if (!items.length) items.push(['พิกัด ' + lat.toFixed(3) + ', ' + lon.toFixed(3), 'ใช้พิกัดโดยประมาณ', '']);
        w.innerHTML = '<div style="width:100%;max-width:480px;max-height:78vh;overflow:auto;border-radius:22px 22px 0 0;background:#111827;color:#fff;padding:16px"><div style="font-weight:800;font-size:15px;margin-bottom:4px">📍 เช็กอินที่ไหนดี?</div><div style="font-size:11px;color:#94a3b8;margin-bottom:10px">ข้อมูลจาก OpenStreetMap • ไม่เก็บพิกัดละเอียด เก็บแค่ชื่อสถานที่</div>'
          + items.map(function (it, i) { return '<button type="button" data-pi="' + i + '" style="display:flex;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:12px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.07);font-size:13px"><span>' + escapeHtml(it[1]) + '</span><span style="color:#94a3b8;font-size:11px;flex:none">' + escapeHtml(it[2]) + '</span></button>'; }).join('')
          + '<button type="button" data-px style="width:100%;margin-top:12px;padding:10px;color:#94a3b8;font-size:12px">ยกเลิก (พิมพ์ชื่อเองได้)</button></div>';
        w.addEventListener('click', function (e) { const b = e.target.closest('[data-pi]'); if (b) { done(items[+b.getAttribute('data-pi')][0]); w.remove(); } else if (e.target === w || e.target.closest('[data-px]')) w.remove(); });
        document.body.appendChild(w);
      };
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("connect-src 'self' https://graph.facebook.com","connect-src 'self' https://overpass-api.de https://nominatim.openstreetmap.org https://graph.facebook.com")
rep("const APP_VERSION = '2.239.3';","const APP_VERSION = '2.240.0';")
rep("      { v: '2.239.3',","      { v: '2.240.0', date: '2026-12-20', how: ['เช็กอิน: กดปุ่ม GPS แล้วขึ้นรายชื่อสถานที่ใกล้ตัว (ร้าน วัด ห้าง ฯลฯ) ให้เลือก พร้อมชื่อย่าน/จังหวัด'], pub: ['เช็กอินเลือกชื่อสถานที่ใกล้ตัวได้'], items: ['เช็กอินแล้วขึ้นชื่อสถานที่ใกล้ตัวให้เลือก'] },\n      { v: '2.239.3',")
open(p,'w',encoding='utf-8').write(s)
