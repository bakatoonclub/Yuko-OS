/* v2.369 แชตโลก "สายลมสื่อสาร" (C1: ในแอป) — ไอคอนลอยเรืองแสง/สั่น/ออร่าคลื่น (เงียบ) + หน้าต่างแชตลอย (มีเสียงเข้า/ออก)
   คอลเลกชัน worldChat/{id} {src:'app'|'dc', from, fn, text, ts} • ช่อง src:'dc' เตรียมไว้ให้สะพาน Discord (C2–C3) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const meName = function () { try { const cu = getCurrentUser() || {}; return String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40); } catch (e) { return 'ผู้เล่น'; } };
  const BR = 'https://yuko-media-app.tetsuyatabasa.workers.dev'; let DCM = [], bridgeOff = 0, tickN = 0, dcMax = 0, dcFirst = true;
  const ALL = function () { return M.concat(DCM).sort(function (a, b) { return a.ts - b.ts; }); };
  const SK = 'rw_wc_seen', PK = 'rw_wc_pos';
  let docked = false, side = 'r', dockTm = 0;
  let M = [], unsub = null, started = false, win = null, seen = 0, first = true, ping = 0, pingTm = 0;
  try { seen = +localStorage.getItem(SK) || 0; } catch (e) {}
  function css() {
    if (document.getElementById('rwWcCss')) return; const c = document.createElement('style'); c.id = 'rwWcCss';
    c.textContent = '#rwWcOrb{position:fixed;z-index:9300;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;background:none;border:0;padding:0;transition:translate .35s cubic-bezier(.2,1,.3,1),opacity .35s,left .3s,scale .2s;animation:rwWcAura 3.4s ease-in-out infinite}#rwWcOrb.drg{transition:none}#rwWcOrb.sr b{right:auto;left:-4px}#rwWcOrb.zap{scale:1.15}'
      + '#rwWcOrb::before,#rwWcOrb::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(196,181,253,.9);opacity:0;pointer-events:none}'
      + '#rwWcOrb .rg{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#22d3ee,#818cf8,#e879f9,#fb7185,#fbbf24,#22d3ee);-webkit-mask:radial-gradient(circle,transparent 52%,#000 56%);mask:radial-gradient(circle,transparent 52%,#000 56%);animation:rwWcSpin 5s linear infinite;filter:drop-shadow(0 0 6px rgba(167,139,250,.9))}#rwWcOrb.zap .rg{animation-duration:.5s}'
      + '#rwWcOrb .ct{position:absolute;inset:7px;border-radius:50%;background:radial-gradient(circle,rgba(129,140,248,.55),rgba(30,27,75,.96) 64%);box-shadow:inset 0 0 12px rgba(167,139,250,.85);overflow:hidden}#rwWcOrb .ct::before{content:"";position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent,rgba(196,181,253,.6),transparent 35%,rgba(103,232,249,.45),transparent 70%);animation:rwWcSpin 2.4s linear infinite reverse}#rwWcOrb .ic{position:relative;font-size:19px;filter:drop-shadow(0 0 5px #fff)}'
      + '#rwWcOrb em{position:absolute;left:50%;top:100%;translate:-50% 3px;white-space:nowrap;font-style:normal;font-weight:900;font-size:11.5px;padding:1px 10px 2px;border-radius:999px;background:rgba(15,23,42,.85);border:1px solid rgba(196,181,253,.55);filter:drop-shadow(0 0 6px rgba(167,139,250,.8))}#rwWcOrb em span{background:linear-gradient(90deg,#67e8f9,#f0abfc,#fde68a);-webkit-background-clip:text;background-clip:text;color:transparent}#rwWcOrb.dk em{opacity:0}#rwWcOrb .bu{position:absolute;inset:0;border-radius:50%;border:3px solid #e9d5ff;pointer-events:none;animation:rwWcBurst .6s ease-out forwards}'
      + '#rwWcOrb.ping{animation:rwWcShake .5s ease-in-out infinite,rwWcGlow 1.4s ease-in-out infinite}#rwWcOrb.ping::before{animation:rwWcWave 1.6s ease-out infinite}#rwWcOrb.ping::after{animation:rwWcWave 1.6s ease-out .8s infinite}'
      + '@keyframes rwWcSpin{to{rotate:360deg}}@keyframes rwWcBurst{to{scale:2.6;opacity:0}}@keyframes rwWcAura{0%,100%{box-shadow:0 0 14px 3px rgba(129,140,248,.45),0 0 30px 8px rgba(232,121,249,.2)}50%{box-shadow:0 0 22px 6px rgba(103,232,249,.55),0 0 44px 14px rgba(167,139,250,.35)}}'
      + '#rwWcOrb b{position:absolute;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#ef4444;font-size:11px;line-height:20px;text-align:center;font-weight:900;display:none}#rwWcOrb.un b{display:block}'
      + '@keyframes rwWcShake{0%,100%{rotate:0deg}20%{rotate:-9deg}40%{rotate:8deg}60%{rotate:-6deg}80%{rotate:5deg}}'
      + '@keyframes rwWcGlow{0%,100%{box-shadow:0 0 10px 2px rgba(103,232,249,.6),0 0 24px 6px rgba(129,140,248,.35)}50%{box-shadow:0 0 22px 7px rgba(103,232,249,.95),0 0 46px 16px rgba(167,139,250,.6)}}'
      + '@keyframes rwWcWave{0%{transform:scale(1);opacity:.85}100%{transform:scale(2.5);opacity:0}}'
      + '#rwWc{position:fixed;z-index:9400;display:flex;flex-direction:column;border-radius:26px;overflow:hidden;color:#fff;background:radial-gradient(420px 240px at 0 0,rgba(34,211,238,.2),transparent 70%),radial-gradient(420px 260px at 100% 0,rgba(232,121,249,.22),transparent 70%),#100e20;border:1px solid rgba(196,181,253,.3);box-shadow:0 24px 60px rgba(0,0,0,.6);opacity:0;scale:.9}#rwWc.on{opacity:1;scale:1;transition:opacity .22s,scale .32s cubic-bezier(.2,1.3,.4,1)}#rwWc.mv{box-shadow:0 34px 80px rgba(0,0,0,.7),0 0 0 2px rgba(167,139,250,.6);transition:none}'
      + '#rwWc .hd{flex:none;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;border-bottom:1px solid rgba(255,255,255,.08)}#rwWc .hd:active{cursor:grabbing}#rwWc .hd .gb{flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:19px;background:linear-gradient(135deg,#22d3ee,#818cf8,#e879f9)}#rwWc .hd div{flex:1;min-width:0}#rwWc .hd b{display:block;font-size:15px;line-height:1.35}#rwWc .hd small{display:block;font-size:11.5px;color:#a5b4fc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwWc .hd button{flex:none;width:40px;height:40px;border-radius:14px;background:rgba(255,255,255,.08);color:#fff;font-size:16px}'
      + '#rwWc .ls{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:8px 12px 12px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;overflow-anchor:none}#rwWc .m{display:flex;gap:8px;align-items:flex-start;margin-top:12px}#rwWc .m.g{margin-top:3px}#rwWc .m.new{animation:rwWcIn .32s cubic-bezier(.2,1.3,.4,1)}@keyframes rwWcIn{from{opacity:0;transform:translateY(14px) scale(.95)}}#rwWc .av{flex:none;width:38px;height:38px;border-radius:50%;padding:0;overflow:hidden;background:#312e81;color:#fff;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;transition:scale .15s}#rwWc .av:active{scale:.88}#rwWc .av img{width:100%;height:100%;object-fit:cover}#rwWc .m.g .av{visibility:hidden;height:0}#rwWc .cx{min-width:0;max-width:calc(100% - 62px)}#rwWc .m.me{flex-direction:row-reverse}#rwWc .m.me .cx{display:flex;flex-direction:column;align-items:flex-end}'
      + '#rwWc .nm{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 4px 3px;font-size:12px;font-weight:700;color:#ddd6fe}#rwWc .m.g .nm{display:none}#rwWc .nm time{font-size:10.5px;font-weight:500;color:#8b8fa8}#rwWc .tg{padding:1px 7px;border-radius:99px;font-size:10px;font-weight:800;background:rgba(129,140,248,.3);color:#c7d2fe}#rwWc .bb{display:inline-block;max-width:100%;padding:9px 13px;border-radius:6px 18px 18px 18px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;background:rgba(255,255,255,.09);cursor:pointer}#rwWc .m.me .bb{border-radius:18px 6px 18px 18px;background:linear-gradient(135deg,#6366f1,#a855f7)}#rwWc .m.hi .bb{box-shadow:0 0 0 2px #fbbf24}#rwWc .m.pic .bb{background:none;padding:0}#rwWc .m.pic .wcText{display:none}#rwWc .bb .wcm-img{max-width:min(100%,200px);max-height:240px;border-radius:16px}#rwWc .qt{display:block;margin-bottom:5px;padding:4px 9px;border-left:3px solid #67e8f9;border-radius:6px;background:rgba(0,0,0,.22);font-size:12.5px;color:#e0e7ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '#rwWc .ax{display:flex;gap:6px;margin-top:5px;animation:rwWcIn .2s}#rwWc .ax button{min-height:36px;padding:0 12px;border-radius:99px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.12);color:#fff}#rwWc .dy{margin:14px auto 2px;width:max-content;padding:3px 12px;border-radius:99px;font-size:11px;color:#a5b4fc;background:rgba(255,255,255,.06)}#rwWc .old{display:block;margin:4px auto;min-height:38px;padding:0 16px;border-radius:99px;font-size:12.5px;font-weight:700;color:#c7d2fe;background:rgba(255,255,255,.07)}#rwWc .em{padding:40px 16px;text-align:center;color:#a5b4fc;font-size:14px;line-height:1.7}'
      + '#rwWc .nw{position:absolute;left:50%;translate:-50% 0;bottom:118px;z-index:3;min-height:40px;padding:0 16px;border-radius:99px;font-size:13px;font-weight:800;color:#fff;background:linear-gradient(135deg,#0ea5e9,#a855f7);box-shadow:0 8px 22px rgba(0,0,0,.45)}#rwWc .rp{flex:none;display:flex;align-items:center;gap:8px;padding:7px 8px 7px 14px;font-size:12.5px;color:#c7d2fe;background:rgba(103,232,249,.1)}#rwWc .rp span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwWc .rp button{width:36px;height:36px;color:#fff}#rwWc .cd{flex:none;padding:8px 14px;font-size:13px;font-weight:700;color:#fde68a;background:rgba(251,191,36,.13);text-align:center;animation:rwWcIn .25s}#rwWc [hidden]{display:none!important}'
      + '#rwWc .ft{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 10px 10px;border-top:1px solid rgba(255,255,255,.08)}#rwWc .ft .wcb{order:0;width:44px!important;height:36px!important;border-radius:12px!important;background:none!important;font-size:18px!important}#rwWc .ft .wcb:active{background:rgba(255,255,255,.14)!important}#rwWc .ft .bk{order:1;flex-basis:100%;height:0}#rwWc .ft .tx{order:2;flex:1;min-width:0;height:44px;padding:0 16px;border-radius:99px;font-size:16px;color:#fff;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);outline:0}#rwWc .ft .tx:focus{border-color:#a78bfa}#rwWc .ft .sd{order:3;flex:none;width:46px;height:46px;border-radius:50%;font-size:17px;font-weight:900;color:#fff;background:linear-gradient(135deg,#0ea5e9,#a855f7);transition:scale .15s}#rwWc .ft .sd:active{scale:.88}#rwWc .ft .sd.co{color:#fde68a;background:conic-gradient(#fbbf24 var(--p,100%),rgba(255,255,255,.14) 0)}#rwWc .ft .sd.co span{display:flex;align-items:center;justify-content:center;width:36px;height:36px;margin:auto;border-radius:50%;background:#1b1830}#rwWc.sk .ft .tx{animation:rwWcNo .3s}@keyframes rwWcNo{25%{translate:-7px 0}75%{translate:7px 0}}#rwWc .ej{order:1;flex-basis:100%;display:flex;gap:2px;overflow-x:auto}#rwWc .ej button{flex:none;width:44px;height:44px;font-size:23px}#rwWc .gp{position:absolute;right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize;touch-action:none}@media(pointer:coarse){#rwWc .gp{display:none}}'
      + '.rwWcX{position:fixed;z-index:9410;width:0;height:0;pointer-events:none}.rwWcX i{position:absolute;left:-7px;top:-7px;width:14px;height:14px;border-radius:50%;background:hsl(var(--h),95%,72%);box-shadow:0 0 16px hsl(var(--h),95%,62%);animation:rwWcPt .75s cubic-bezier(.1,.8,.3,1) both}@keyframes rwWcPt{to{transform:translate(var(--x),var(--y)) scale(.1);opacity:0}}.rwWcX u{position:absolute;left:-40px;top:-40px;width:80px;height:80px;border-radius:50%;border:4px solid #c4b5fd;animation:rwWcRg .7s ease-out both}.rwWcX u+u{animation-delay:.12s;border-color:#67e8f9}@keyframes rwWcRg{from{transform:scale(.2);opacity:1}to{transform:scale(2.4);opacity:0}}'
      + '#rwWcOrb.wv.dk::before{animation:rwWcWave 3.6s ease-out infinite}#rwWcOrb.wv.dk::after{animation:rwWcWave 3.6s ease-out 1.8s infinite}#rwWcPv{position:fixed;z-index:9299;max-width:min(250px,calc(100vw - 90px));padding:9px 13px;border-radius:18px;color:#fff;font-size:13px;line-height:1.45;text-align:left;background:linear-gradient(135deg,rgba(49,46,129,.97),rgba(112,26,117,.97));border:1px solid rgba(196,181,253,.5);box-shadow:0 10px 28px rgba(0,0,0,.5);animation:rwWcIn .3s cubic-bezier(.2,1.4,.4,1)}#rwWcPv b{display:block;font-size:12px;color:#a5f3fc}#rwWcPv span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
      + '@media (prefers-reduced-motion:reduce){#rwWcOrb,#rwWcOrb .rg,#rwWcOrb .ct::before,#rwWcOrb.ping,#rwWcOrb.ping::before,#rwWcOrb.ping::after{animation:none!important}#rwWcOrb.ping{box-shadow:0 0 18px 6px rgba(103,232,249,.9)}#rwWc{transition:none}}';
    document.head.appendChild(c);
  }
  function orb() {
    let o = document.getElementById('rwWcOrb'); if (o) return o; css();
    o = document.createElement('button'); o.type = 'button'; o.id = 'rwWcOrb'; o.setAttribute('aria-label', 'แชตโลก สายลมสื่อสาร'); o.innerHTML = '<i class="rg"></i><i class="ct"></i><span class="ic">💬</span><b></b><em><span>แชตโลก</span></em>';
    let p = null; try { p = JSON.parse(localStorage.getItem(PK) || 'null'); } catch (e) {} const W = innerWidth, H = innerHeight;
    o.style.left = Math.max(0, Math.min(W - 58, p && p.x != null ? p.x : W - 58)) + 'px'; o.style.top = Math.max(60, Math.min(H - 110, p && p.y != null ? p.y : H - 250)) + 'px';
    let dr = null, moved = 0; o.addEventListener('pointerdown', function (e) { clearTimeout(dockTm); docked = false; applyDock(); o.classList.add('drg'); dr = { x: e.clientX, y: e.clientY, l: o.offsetLeft, t: o.offsetTop }; moved = 0; try { o.setPointerCapture(e.pointerId); } catch (er) {} });
    o.addEventListener('pointermove', function (e) { if (!dr) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = 1; if (moved) { o.style.left = Math.max(2, Math.min(innerWidth - 58, dr.l + dx)) + 'px'; o.style.top = Math.max(50, Math.min(innerHeight - 60, dr.t + dy)) + 'px'; } });
    o.addEventListener('pointerup', function () { if (!dr) return; dr = null; o.classList.remove('drg'); if (moved) { try { localStorage.setItem(PK, JSON.stringify({ x: o.offsetLeft, y: o.offsetTop })); } catch (e) {} const cx0 = o.offsetLeft + 29; if (cx0 < 80 || cx0 > innerWidth - 80) dockNow(); else schedDock(); } else { zap(o); toggle(); } });
    o.addEventListener('mouseenter', function () { if (docked) { docked = false; applyDock(); } clearTimeout(dockTm); }); o.addEventListener('mouseleave', schedDock);
    document.body.appendChild(o); schedDock(); return o;
  }
  function zap(o) { try { sfx('tap'); o.classList.add('zap'); const b = document.createElement('i'); b.className = 'bu'; o.appendChild(b); setTimeout(function () { b.remove(); o.classList.remove('zap'); }, 620); } catch (e) {} }
  function applyDock() { const o = document.getElementById('rwWcOrb'); if (!o) return; o.classList.toggle('sr', side === 'r'); o.classList.toggle('dk', docked && !win); if (!docked || win) { o.style.translate = ''; o.style.opacity = ''; return; } const hot = ping || unread() > 0, vis = hot ? 34 : 16; o.style.translate = (side === 'l' ? -(58 - vis) : (58 - vis)) + 'px 0'; o.style.opacity = hot ? '1' : '.55'; }
  function dockNow() { const o = document.getElementById('rwWcOrb'); if (!o || win) return; side = (o.offsetLeft + 29 < innerWidth / 2) ? 'l' : 'r'; o.style.left = (side === 'l' ? 0 : innerWidth - 58) + 'px'; docked = true; o.classList.add('wv'); applyDock(); try { localStorage.setItem(PK, JSON.stringify({ x: o.offsetLeft, y: o.offsetTop })); } catch (e) {} }
  function schedDock() { clearTimeout(dockTm); dockTm = setTimeout(dockNow, 7000); }
  function unread() { const me = CU() && CU().user.uid; return ALL().filter(function (m) { return m.ts > seen && m.from !== me; }).length; }
  function paintOrb() { const o = document.getElementById('rwWcOrb'); if (!o) return; const n = unread(); o.classList.toggle('un', n > 0 && !win); o.querySelector('b').textContent = n > 9 ? '9+' : n; o.classList.toggle('ping', !!ping && !win); o.style.display = CU() ? 'flex' : 'none'; applyDock(); }
  function linkedText(value) {
    const parts = String(value || '').split(/(https?:\/\/[^\s<>"']+)/gi);
    return parts.map(function (part, index) {
      if (index % 2 === 0) return esc(part);
      const url = part.replace(/[),.!?\]]+$/, '');
      try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return esc(part);
        return '<a style="text-decoration:underline" target="_blank" rel="noopener noreferrer" href="' + esc(parsed.href) + '">' + esc(url) + '</a>' + esc(part.slice(url.length));
      } catch (e) { return esc(part); }
    }).join('');
  }
  /* ===== v2.546 หน้าต่างแชตโลก: ลากอิสระ • วาดเฉพาะข้อความที่เปลี่ยน • รูปโปรไฟล์ • ตอบ/คัดลอก/ลบ/แจ้ง • กันฟลัด ===== */
  const WK = 'rw_wc_win', OLD = []; let stick = true, reply = null, muted = false, noOld = false, asked = {}, lastPop = 0;
  try { muted = localStorage.getItem('rw_wc_mute') === '1'; } catch (e) {}
  const lite = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  const $w = function (q) { return win && win.querySelector(q); };
  const userOf = function (m) { return m.src === 'dc' ? null : (state.users || []).find(function (u) { return u.cloudUid === m.from; }) || (CU() && m.from === CU().user.uid ? getCurrentUser() : null); };
  const hm = function (t) { const d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
  const day = function (t) { return new Date(t).toDateString(); };
  const rows = function () { const s = {}; return OLD.concat(ALL()).filter(function (m) { return !s[m.id] && (s[m.id] = 1); }).sort(function (a, b) { return a.ts - b.ts; }); };
  function face(m) {
    if (m.src === 'dc') return '<span class="av" style="background:#5865f2" aria-hidden="true">💬</span>'; const u = userOf(m), n = (u && (u.displayName || u.username)) || m.fn || '?';
    if (!u && m.from && !asked[m.from]) { asked[m.from] = 1; try { CU().userForUid(m.from).then(function () { paint(); }).catch(function () {}); } catch (e) {} }
    return '<button type="button" class="av" data-wa="prof" aria-label="ดูโปรไฟล์ ' + esc(n) + '">' + (u && u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : esc(Array.from(n.replace(/^[เแโใไ]/, ''))[0] || '?')) + '</button>';
  }
  function body(m) { let t = String(m.text || ''), q = ''; const k = /^> ([^\n]{1,90})\n([\s\S]+)$/.exec(t); if (k) { q = '<span class="qt">↪ ' + esc(k[1]) + '</span>'; t = k[2]; } return '<div class="bb" data-wa="act">' + q + '<div class="wcText">' + linkedText(t) + '</div>' + (window.rwWcBubble ? window.rwWcBubble(m) : '') + '</div>'; }
  function html(m, p) {
    const C = CU(), me = C && C.user.uid, mine = m.src !== 'dc' && m.from === me, same = p && p.src === m.src && p.from === m.from && p.fn === m.fn && m.ts - p.ts < 240000 && day(p.ts) === day(m.ts), u = userOf(m), cu = getCurrentUser() || {};
    const hi = !mine && cu.username && new RegExp('(^|\\s)@' + String(cu.username).replace(/[^\w.]/g, '') + '(?![\\w.])', 'i').test(m.text || '');
    return ['m' + (mine ? ' me' : '') + (same ? ' g' : '') + (hi ? ' hi' : '') + (m.url && !m.text && m.mtype === 'image' ? ' pic' : ''), face(m) + '<div class="cx"><div class="nm">' + esc((u && (u.displayName || u.username)) || m.fn || 'ผู้เล่น') + (m.src === 'dc' ? '<span class="tg">Discord</span>' : '') + '<time>' + hm(m.ts) + '</time></div>' + body(m) + '</div>'];
  }
  function paint() {
    const l = $w('.ls'); if (!l) return; const A = rows(), have = l.__m || (l.__m = {}), keep = {}; let prev = null, at = l.querySelector('.old').nextSibling, added = 0;
    const put = function (el) { if (el === at) at = at.nextSibling; else l.insertBefore(el, at); };
    const node = function (key, cls, h) { let el = have[key]; keep[key] = 1; const sig = cls + h; if (!el) { el = have[key] = document.createElement('div'); el.dataset.id = key; if (l.__i) { el.__n = 1; added++; } } if (el.__s !== sig) { const ax = el.querySelector('.ax'); el.className = cls + (el.__n ? ' new' : ''); el.innerHTML = h; el.__s = sig; el.removeAttribute('data-lpv'); if (ax) el.querySelector('.cx').appendChild(ax); if (el.__n) setTimeout(function () { el.__n = 0; el.classList.remove('new'); }, 400); } put(el); };
    A.forEach(function (m) { if (!prev || day(prev.ts) !== day(m.ts)) node('d' + day(m.ts), 'dy', day(m.ts) === day(Date.now()) ? 'วันนี้' : new Date(m.ts).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })); const h = html(m, prev); node(m.id, h[0], h[1]); prev = m; });
    if (!A.length) node('em', 'em', '🌍<br>ยังไม่มีใครคุย<br>ทักคนแรกเลย'); Object.keys(have).forEach(function (k) { if (!keep[k]) { have[k].remove(); delete have[k]; } });
    l.querySelector('.old').hidden = noOld || A.length < 30;
    const since = Date.now() - 15 * 60000, who = {}; A.forEach(function (m) { if (m.ts > since) who[m.src + (m.from === 'dc' ? m.fn : m.from)] = 1; }); const n = Object.keys(who).length; $w('.hd small').textContent = (n ? '🟢 กำลังคุย ' + n + ' คน • ' : '') + 'แอป ↔ Discord';
    if (stick || !l.__i) { l.scrollTop = l.scrollHeight; stick = true; } else if (added) { l.__u = (l.__u || 0) + added; $w('.nw').hidden = false; $w('.nw').textContent = '↓ ข้อความใหม่ ' + l.__u; }
    l.__i = 1; if (window.rwLinkPreview) window.rwLinkPreview.scan();
  }
  function toEnd() { const l = $w('.ls'); if (!l) return; stick = true; l.__u = 0; $w('.nw').hidden = true; l.scrollTop = l.scrollHeight; }
  async function older() {
    const C = CU(), l = $w('.ls'), b = $w('.old'), A = rows().filter(function (m) { return m.src !== 'dc'; }); if (!C || !A.length || b.disabled) return; b.disabled = true; b.textContent = 'กำลังโหลด…';
    try { const s = await C.db.collection('worldChat').where('ts', '<', A[0].ts).orderBy('ts', 'desc').limit(30).get(); if (s.docs.length < 30) noOld = true; s.docs.forEach(function (d) { OLD.push(Object.assign(d.data(), { id: d.id })); }); const h0 = l.scrollHeight - l.scrollTop; stick = false; l.__i = 0; const keepTop = function () { l.scrollTop = l.scrollHeight - h0; }; const e0 = l.__u; l.__i = 1; paint(); l.__u = e0; if (!e0) $w('.nw').hidden = true; keepTop(); } catch (e) { try { showToast('โหลดข้อความเก่าไม่สำเร็จ', 'warn'); } catch (x) {} }
    b.disabled = false; b.textContent = '↑ ดูข้อความก่อนหน้า';
  }
  function markSeen() { const A = ALL(), t = A.length ? A[A.length - 1].ts : Date.now(); seen = Math.max(seen, t); try { localStorage.setItem(SK, String(seen)); } catch (e) {} paintOrb(); }

  /* ---------- กันฟลัด: ส่งถี่ 5 ข้อความใน 8 วิ หรือข้อความเดิม 3 ครั้ง → พัก 3 วิ (ซ้ำอีก 4 แล้ว 5 วิ) ---------- */
  let log = [], coolTo = 0, coolAll = 1, level = 0, lastTrip = 0, coolT = 0;
  const left = function () { return Math.max(0, coolTo - Date.now()); };
  function coolPaint() {
    const ms = left(), s = Math.ceil(ms / 1000), sd = $w('.sd'), cd = $w('.cd'); if (!ms) { clearInterval(coolT); coolT = 0; } if (!sd) return;
    sd.classList.toggle('co', ms > 0); if (ms) { sd.style.setProperty('--p', ms / coolAll * 100 + '%'); if (sd.dataset.s !== String(s)) { sd.dataset.s = s; sd.innerHTML = '<span>' + s + '</span>'; } cd.hidden = false; const t = '🫧 ส่งเร็วไปนิด พักแป๊บนะ อีก ' + s + ' วินาที'; if (cd.textContent !== t) cd.textContent = t; }
    else if (sd.dataset.s) { delete sd.dataset.s; sd.textContent = '➤'; cd.hidden = true; const i = $w('.tx'); if (i && i.value) sfx('bloop'); }
  }
  function cool(sec) { coolAll = sec * 1000; coolTo = Date.now() + coolAll; clearInterval(coolT); coolT = setInterval(coolPaint, 100); coolPaint(); }
  function shake() { if (!win) return; win.classList.remove('sk'); void win.offsetWidth; win.classList.add('sk'); try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} }
  window.rwWcGate = function (key) { /* true = ส่งได้ */
    if (left()) { shake(); coolPaint(); return false; } const now = Date.now(); log = log.filter(function (x) { return now - x.t < 20000; });
    const fast = log.filter(function (x) { return now - x.t < 8000; }).length >= 5, dup = log.filter(function (x) { return x.k === key; }).length >= 2;
    if (fast || dup) { level = now - lastTrip < 60000 ? Math.min(2, level + 1) : 0; lastTrip = now; log = []; cool(3 + level); shake(); return false; }
    log.push({ t: now, k: key }); return true;
  };
  /* เขียนคู่กับ wcRate เพื่อให้กฎฝั่งเซิร์ฟเวอร์บังคับ 1 ข้อความ/วินาที แม้ถูกดัดแปลงแอป */
  let lastPut = 0, line = Promise.resolve();
  window.rwWcPut = function (d) {
    const job = line.then(async function () {
      const C = CU(); if (!C) throw { code: 'offline' }; const wait = 1150 - (Date.now() - lastPut); if (wait > 0) await new Promise(function (z) { setTimeout(z, wait); }); lastPut = Date.now();
      const ref = C.db.collection('worldChat').doc(), FV = window.firebase.firestore.FieldValue, b = C.db.batch(); b.set(C.db.collection('wcRate').doc(C.user.uid), { t: FV.serverTimestamp(), m: ref.id }); b.set(ref, d);
      try { await b.commit(); } catch (e) { if (!e || e.code !== 'permission-denied') throw e; await ref.set(d); /* กฎชุดเก่า */ }
      return ref.id;
    }); line = job.catch(function () {}); return job;
  };
  async function send() {
    const inp = $w('.tx'); if (!inp) return; let t = inp.value.trim(); if (!t) return; if (!CU()) { try { showToast('ยังไม่เชื่อมต่อ Cloud รอสักครู่แล้วส่งใหม่นะ', 'warn'); } catch (e) {} return; }
    if (!window.rwWcGate(t)) return; const raw = inp.value, rp = reply; if (rp) t = '> ' + rp + '\n' + t; t = t.slice(0, 300); inp.value = ''; setReply(null); stick = true;
    try { await window.rwWcPut({ src: 'app', from: CU().user.uid, fn: meName(), text: t, ts: Date.now() }); sfx('bloop'); toEnd(); try { window.rwQuest && window.rwQuest.add('wchat'); } catch (e) {} bridge('wcsend', { text: t, fn: meName() }); }
    catch (e) { if (inp.isConnected && !inp.value) { inp.value = raw; setReply(rp); } try { showToast('ส่งไม่สำเร็จ ' + (e && e.code === 'permission-denied' ? 'ส่งถี่เกินไปหรือไม่มีสิทธิ์ ลองใหม่อีกครั้ง' : e && e.code === 'resource-exhausted' ? 'ระบบเต็มชั่วคราว ลองใหม่ภายหลัง' : 'ลองใหม่อีกครั้งนะ'), 'warn'); } catch (er) {} }
  }
  window.rwWcSendPic = function (u) { if (!CU() || !window.rwWcGate(u)) return; stick = true; window.rwWcPut({ src: 'app', from: CU().user.uid, fn: meName(), text: '', ts: Date.now(), mtype: 'image', url: u }).then(toEnd).catch(function () { showToast('ส่งไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }); };
  function setReply(q) { reply = q; const r = $w('.rp'); if (!r) return; r.hidden = !q; if (q) { r.querySelector('span').textContent = '↪ ตอบ ' + q; $w('.tx').focus(); } }

  /* ---------- หน้าต่าง ---------- */
  function box() {
    let p = {}; try { p = JSON.parse(localStorage.getItem(WK) || '{}') || {}; } catch (e) {} const v = window.visualViewport, vw = innerWidth, vh = (v && v.height) || innerHeight, ot = (v && v.offsetTop) || 0, nav = vh < innerHeight - 120 ? 0 : (window.__rwLay && window.__rwLay.nav) || 0;
    const w = Math.max(280, Math.min(p.w || 380, vw - 16)), h = Math.max(220, Math.min(p.h || 560, vh - 16 - (p.x == null ? nav + 50 : 0))); let x = p.x == null ? vw - w - 8 : p.x, y = p.y == null ? innerHeight - nav - h - 12 : p.y;
    x = Math.max(8, Math.min(vw - w - 8, x)); y = Math.max(ot + 8, Math.min(ot + vh - h - 8, y)); return { x: x, y: y, w: w, h: h };
  }
  function layout() { if (!win || win.classList.contains('mv')) return; const b = box(); win.style.left = b.x + 'px'; win.style.top = b.y + 'px'; win.style.width = b.w + 'px'; win.style.height = b.h + 'px'; if (stick) toEnd(); }
  function saveBox(o) { let p = {}; try { p = JSON.parse(localStorage.getItem(WK) || '{}') || {}; } catch (e) {} try { localStorage.setItem(WK, JSON.stringify(Object.assign(p, o))); } catch (e) {} }
  window.addEventListener('resize', layout); if (window.visualViewport) { window.visualViewport.addEventListener('resize', layout); window.visualViewport.addEventListener('scroll', layout); }
  function drag(h, size) {
    let d = null; h.addEventListener('pointerdown', function (e) { if (e.button > 0 || e.target.closest('button')) return; const r = win.getBoundingClientRect(); d = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, w: r.width, h: r.height, id: e.pointerId }; win.classList.add('mv'); try { h.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    let raf = 0, ev = null; h.addEventListener('pointermove', function (e) { if (!d || e.pointerId !== d.id) return; ev = e; if (raf) return; raf = requestAnimationFrame(function () { raf = 0; if (!d || !win) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y; if (size) { win.style.width = Math.max(280, Math.min(innerWidth - d.l - 8, d.w + dx)) + 'px'; win.style.height = Math.max(260, Math.min(innerHeight - d.t - 8, d.h + dy)) + 'px'; } else { win.style.left = Math.max(-d.w * .4, Math.min(innerWidth - d.w * .6, d.l + dx)) + 'px'; win.style.top = Math.max(6, Math.min(innerHeight - 70, d.t + dy)) + 'px'; } }); });
    const up = function () { if (!d) return; d = null; win.classList.remove('mv'); if (size) saveBox({ w: win.offsetWidth, h: win.offsetHeight }); else saveBox({ x: win.offsetLeft, y: win.offsetTop }); win.style.transition = 'left .3s cubic-bezier(.2,1.2,.4,1),top .3s cubic-bezier(.2,1.2,.4,1),opacity .2s'; layout(); const w = win; setTimeout(function () { w.style.transition = ''; }, 320); };
    h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }
  function open() {
    if (win) return; if (!CU()) { try { showToast('ต้องล็อกอินก่อนถึงจะแชตโลกได้', 'warn'); } catch (e) {} return; } css(); listen(); const pv = document.getElementById('rwWcPv'); if (pv) pv.remove();
    const w = document.createElement('div'); w.id = 'rwWc'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'แชตโลก');
    w.innerHTML = '<div class="hd"><span class="gb">🌍</span><div><b>แชตโลก</b><small></small></div><button type="button" data-wa="mute" aria-label="เปิดปิดข้อความเด้ง"></button><button type="button" data-wa="min" aria-label="พับเก็บเข้ามุม">—</button></div><div class="ls"><button type="button" class="old" data-wa="old" hidden>↑ ดูข้อความก่อนหน้า</button></div><button type="button" class="nw" data-wa="end" hidden></button><div class="rp" hidden><span></span><button type="button" data-wa="norp" aria-label="ยกเลิกตอบ">✕</button></div><div class="cd" role="status" hidden></div>'
      + '<div class="ft"><button type="button" class="wcb" data-wa="emo" aria-label="อีโมจิ">😊</button><button type="button" class="wcb" data-wa="stk" aria-label="มีมและสติกเกอร์">🖼️</button><div class="ej" hidden>' + ['😂', '❤️', '👍', '🔥', '🥺', '😭', '🎉', '😮', '🙏', '👋'].map(function (x) { return '<button type="button" data-wa="em1">' + x + '</button>'; }).join('') + '</div><span class="bk"></span><input class="tx" maxlength="260" enterkeyhint="send" autocomplete="off" placeholder="คุยกับทุกคน…" aria-label="ข้อความ"><button type="button" class="sd" aria-label="ส่ง">➤</button></div><span class="gp"></span>';
    document.body.appendChild(w); win = w; stick = true; layout(); const mu = w.querySelector('[data-wa=mute]'), mp = function () { mu.textContent = muted ? '🔕' : '🔔'; }; mp(); paint(); requestAnimationFrame(function () { w.classList.add('on'); toEnd(); }); sfx('up'); markSeen(); ping = 0; applyDock(); coolPaint();
    drag(w.querySelector('.hd')); drag(w.querySelector('.gp'), true);
    const l = w.querySelector('.ls'); l.addEventListener('scroll', function () { stick = l.scrollHeight - l.scrollTop - l.clientHeight < 60; if (stick) { l.__u = 0; w.querySelector('.nw').hidden = true; } }, { passive: true });
    l.addEventListener('load', function () { if (stick) l.scrollTop = l.scrollHeight; }, true); new MutationObserver(function () { if (stick) l.scrollTop = l.scrollHeight; }).observe(l, { childList: true, subtree: true });
    w.querySelector('.sd').addEventListener('click', send); w.querySelector('.tx').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } });
    w.addEventListener('click', function (e) {
      const b = e.target.closest('[data-wa]'); if (!b) return; const k = b.dataset.wa, el = b.closest('.m'), m = el && rows().find(function (x) { return x.id === el.dataset.id; }), tx = w.querySelector('.tx'), C = CU();
      if (k === 'min') close(); else if (k === 'end') toEnd(); else if (k === 'old') older(); else if (k === 'norp') setReply(null);
      else if (k === 'mute') { muted = !muted; try { localStorage.setItem('rw_wc_mute', muted ? '1' : '0'); } catch (x) {} mp(); showToast(muted ? 'ปิดข้อความเด้งจากแชตโลกแล้ว' : 'มีข้อความใหม่จะเด้งบอก', 'info'); }
      else if (k === 'emo') { const j = w.querySelector('.ej'); j.hidden = !j.hidden; } else if (k === 'em1') { tx.value = (tx.value + b.textContent).slice(0, 260); tx.focus(); }
      else if (k === 'stk') window.rwStickers && window.rwStickers.open({ fn: window.rwWcSendPic });
      else if (!m) return; else if (k === 'prof') { const u = userOf(m); if (u) { close(); setTimeout(function () { openMemberProfile(u.id); }, 200); } }
      else if (k === 'act') {
        if (e.target.closest('a,button,video,audio,iframe,.wcm-a,.wcm-img,.rwLpRow,.rwEmb')) return; const o = w.querySelector('.ax'), was = o && o.parentNode === el.querySelector('.cx'); if (o) o.remove(); if (was) return; const mine = C && m.from === C.user.uid && m.src !== 'dc';
        const x = document.createElement('div'); x.className = 'ax'; x.innerHTML = '<button type="button" data-wa="rep">↪ ตอบ</button>' + (m.text ? '<button type="button" data-wa="cp">คัดลอก</button>' : '') + (mine || (C && C.myRole === 'owner' && m.src !== 'dc') ? '<button type="button" data-wa="del">ลบ</button>' : '') + (!mine && m.src !== 'dc' ? '<button type="button" data-wa="rpt">แจ้ง</button>' : ''); el.querySelector('.cx').appendChild(x);
      } else {
        const x = w.querySelector('.ax'); if (x) x.remove(); const plain = String(m.text || '').replace(/^> [^\n]*\n/, '');
        if (k === 'rep') setReply(((m.fn || 'ผู้เล่น') + ': ' + (plain || 'รูปภาพ')).replace(/\s+/g, ' ').slice(0, 60)); else if (k === 'cp') copyText(plain, 'คัดลอกแล้ว');
        else if (k === 'del') C.db.collection('worldChat').doc(m.id).delete().then(function () { const i = OLD.findIndex(function (z) { return z.id === m.id; }); if (i >= 0) OLD.splice(i, 1); paint(); }).catch(function () { showToast('ลบไม่สำเร็จ', 'warn'); });
        else if (k === 'rpt' && window.openReport) window.openReport({ type: 'user', id: (userOf(m) || {}).id || m.from, uid: m.from, label: 'ข้อความในแชตโลก: ' + plain.slice(0, 80) });
      }
    });
  }
  /* ---------- พับ: ย่อวิ่งเข้ามุม → ระเบิด → ซ่อนเหลือคลื่น ---------- */
  function burst(x, y, big) {
    if (lite()) return; const s = document.createElement('span'); s.className = 'rwWcX'; s.style.left = x + 'px'; s.style.top = y + 'px'; let h = '<u></u><u></u>'; const n = big ? 18 : 11;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .4, r = (big ? 70 : 46) + Math.random() * 60; h += '<i style="--x:' + Math.round(Math.cos(a) * r) + 'px;--y:' + Math.round(Math.sin(a) * r) + 'px;--h:' + Math.round(180 + Math.random() * 150) + '"></i>'; } s.innerHTML = h; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 950);
  }
  function corner(r) { const B = window.__rwLay || {}, L = r.left + r.width / 2 < innerWidth / 2, T = r.top + r.height / 2 < innerHeight / 2; return { s: L ? 'l' : 'r', x: L ? 0 : innerWidth - 58, y: T ? (B.top || 56) + 14 : innerHeight - (B.nav || 20) - 96 }; }
  function close() {
    if (!win) return; const w = win, r = w.getBoundingClientRect(), c = corner(r), o = orb(); win = null; markSeen(); clearTimeout(dockTm); docked = false; side = c.s; o.style.left = c.x + 'px'; o.style.top = c.y + 'px'; o.style.opacity = '0'; o.classList.add('wv'); try { localStorage.setItem(PK, JSON.stringify({ x: c.x, y: c.y })); } catch (e) {} sfx('down');
    const dx = c.x + 29 - (r.left + r.width / 2), dy = c.y + 29 - (r.top + r.height / 2), done = function () { w.remove(); burst(c.x + 29, c.y + 29, true); sfx('bloop'); o.style.opacity = ''; if (o.animate && !lite()) o.animate([{ scale: '.2' }, { scale: '1.35' }, { scale: '.9' }, { scale: '1' }], { duration: 420, easing: 'ease-out' }); dockTm = setTimeout(dockNow, 1100); };
    w.style.pointerEvents = 'none'; if (lite() || !w.animate) return done();
    const a = w.animate([{ transform: 'none', borderRadius: '26px', opacity: 1 }, { transform: 'translate(' + dx * .15 + 'px,' + (dy * .15 - 14) + 'px) scale(.72)', borderRadius: '60px', opacity: 1, offset: .4 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.08)', borderRadius: '300px', opacity: .6 }], { duration: 430, easing: 'cubic-bezier(.5,0,.7,.4)', fill: 'forwards' }); let once = 0; const fin = function () { if (!once++) done(); }; a.onfinish = fin; setTimeout(fin, 700);
  }
  /* ข้อความใหม่ตอนพับอยู่: ระเบิดออกจากมุม + เห็นตัวอย่าง 4 วิ แล้วกลับไปซ่อน */
  function pop(m) {
    if (win || muted || document.hidden || !m || Date.now() - lastPop < 6000) return; const o = document.getElementById('rwWcOrb'); if (!o || !o.getClientRects().length) return; lastPop = Date.now(); clearTimeout(dockTm); docked = false; applyDock();
    setTimeout(function () { if (win) return; const r = o.getBoundingClientRect(); burst(r.left + 29, r.top + 29, false); if (o.animate && !lite()) o.animate([{ scale: '1' }, { scale: '1.4 .8' }, { scale: '.85 1.25' }, { scale: '1' }], { duration: 460 }); const old = document.getElementById('rwWcPv'); if (old) old.remove(); const b = document.createElement('button'); b.type = 'button'; b.id = 'rwWcPv'; b.innerHTML = '<b>' + esc(m.fn || 'ผู้เล่น') + '</b><span>' + esc(String(m.text || (m.mtype === 'audio' ? '🎤 ข้อความเสียง' : '🖼️ ส่งรูป')).replace(/^> [^\n]*\n/, '').slice(0, 90)) + '</span>'; b.style.top = Math.max(60, Math.min(innerHeight - 90, r.top - 2)) + 'px'; b.style[r.left > innerWidth / 2 ? 'right' : 'left'] = '68px'; b.addEventListener('click', open); document.body.appendChild(b); setTimeout(function () { b.remove(); }, 4000); }, 260);
    dockTm = setTimeout(dockNow, 4600);
  }
  function toggle() { if (win) close(); else open(); }
  async function bridge(op, body) {
    try { const C = CU(); if (!C || bridgeOff) return null; const tok = await C.user.getIdToken(); const r = await fetch(BR, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(Object.assign({ op: op }, body || {})) }); if (r.status === 501) { bridgeOff = 1; return null; } if (!r.ok) return null; return await r.json(); } catch (e) { return null; }
  }
  async function pull() {
    if (document.hidden || bridgeOff || !CU()) return; const j = await bridge('wcpull'); if (!j || !j.msgs) return;
    const mx = j.msgs.length ? Math.max.apply(null, j.msgs.map(function (m) { return m.ts; })) : 0; const fresh = !dcFirst && mx > dcMax; dcFirst = false; dcMax = Math.max(dcMax, mx);
    DCM = j.msgs.map(function (m) { return { src: 'dc', id: 'dc' + m.id, from: 'dc', fn: m.fn, text: m.text, ts: m.ts }; });
    if (win) { paint(); markSeen(); } else if (fresh) { ping = 1; clearTimeout(pingTm); pingTm = setTimeout(function () { ping = 0; paintOrb(); }, 12000); pop(DCM[DCM.length - 1]); } paintOrb();
  }
  function listen() {
    const C = CU(); if (!C || unsub) return;
    unsub = C.db.collection('worldChat').orderBy('ts', 'desc').limit(40).onSnapshot(function (sn) {
      const arr = []; sn.forEach(function (d) { const o = d.data(); o.id = d.id; arr.push(o); }); arr.sort(function (a, b) { return a.ts - b.ts; });
      if (!C.user) { try { unsub && unsub(); } catch (e) {} unsub = null; first = true; return; } /* v2.412 ออกจากระบบแล้ว → หยุดฟัง (เดิมพัง C.user=null) */
      const me = C.user.uid, oldMax = M.length ? M[M.length - 1].ts : 0; M = arr;
      const fresh = !first && arr.some(function (m) { return m.ts > oldMax && m.from !== me; }); first = false;
      if (win) { paint(); markSeen(); } else if (fresh) { ping = 1; clearTimeout(pingTm); pingTm = setTimeout(function () { ping = 0; paintOrb(); }, 12000); pop(arr[arr.length - 1]); }
      paintOrb();
    }, function () { unsub = null; });
    window.addEventListener('yukocloud:auth', function () { const C2 = window.YukoCloud; if (!(C2 && C2.user) && unsub) { try { unsub(); } catch (e) {} unsub = null; first = true; M = []; } }, { once: true });
  }
  function boot() { try { if (!CU()) { const o = document.getElementById('rwWcOrb'); if (o) o.style.display = 'none'; return; } orb(); if (!started) { started = true; } listen(); paintOrb(); } catch (e) {} }
  setInterval(boot, 3000); setInterval(function () { tickN++; if (win || tickN % 3 === 0) pull(); }, 6000); setTimeout(boot, 1500);
  window.rwWorldChat = { open: open, close: close };
})();
