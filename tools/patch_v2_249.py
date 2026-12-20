import re
p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# rules
r=open('firestore.rules',encoding='utf-8').read()
ra="    match /devices/{uid} {"
assert r.count(ra)==1
if '/pets/{uid}' not in r: r=r.replace(ra,"""    match /pets/{uid} { // v2.249 สัตว์เลี้ยงสาธารณะ (ชื่อ เลเวล ความสนิท อารมณ์) — เจ้าของเขียนของตัวเอง ทุกคนที่ล็อกอินอ่านได้
      allow read: if signedIn();
      allow create, update: if isOwner(uid) && !blocked() && request.resource.data.keys().hasOnly(['name', 'owner', 'plv', 'lv', 'bond', 'm', 'ts'])
        && request.resource.data.name is string && request.resource.data.name.size() >= 1 && request.resource.data.name.size() <= 20
        && request.resource.data.owner is string && request.resource.data.owner.size() <= 40
        && request.resource.data.plv is int && request.resource.data.plv >= 1 && request.resource.data.plv <= 999
        && request.resource.data.lv is int && request.resource.data.lv >= 0 && request.resource.data.lv <= 4
        && request.resource.data.bond is int && request.resource.data.bond >= 0 && request.resource.data.bond <= 99999
        && request.resource.data.m in ['joy', 'happy', 'ok', 'sad', 'sulk', 'angry', 'sick', 'sleep', 'eat'];
      allow delete: if isOwner(uid);
    }
"""+ra)
open('firestore.rules','w',encoding='utf-8').write(r)
# CSS scoping
a=s.index("      const CSS = '#rwPet{position:fixed"); b=s.index("      const SVG = '<svg viewBox")
seg=s[a:b]; seg=re.sub(r"#rwPet(?=[\s\.\[\{,:])", ":is(#rwPet,.rwpv)", seg); s=s[:a]+seg+s[b:]
rep("        const st = document.createElement('style'); st.id = 'rwPetCss'; st.textContent = CSS; document.head.appendChild(st);\n        el = document.createElement('div'); el.id = 'rwPet';","        ensureCss();\n        el = document.createElement('div'); el.id = 'rwPet';")
view = r"""      function ensureCss() { if (document.getElementById('rwPetCss')) return; const st = document.createElement('style'); st.id = 'rwPetCss'; st.textContent = CSS + '.rwpv{position:relative!important;left:auto!important;top:auto!important;margin:0 auto;z-index:auto!important;cursor:pointer}'; document.head.appendChild(st); }
      const RANKS = ['🥉 บรอนซ์', '🥈 ซิลเวอร์', '🥇 โกลด์', '💎 แพลทินัม', '👑 ไดมอนด์'];
      let pubT = 0, pubSig = '';
      function pubSoon() { if (pubT) return; pubT = setTimeout(function () { pubT = 0; pushPub(); }, 90000); }
      async function pushPub() {
        try {
          const C = window.YukoCloud; const cu = getCurrentUser(); if (!(S && C && C.ready && C.user && C.db && cu && cu.cloudUid === C.user.uid)) return;
          const m = mood(); const d = { name: String(S.name).slice(0, 16), owner: String(cu.displayName || cu.username || '').slice(0, 30), plv: Math.min(999, 1 + Math.floor((S.bond || 0) / 10)), lv: lvl(), bond: Math.min(99999, Math.floor(S.bond || 0)), m: LABEL[m] ? m : 'ok' };
          const sig = JSON.stringify(d); if (sig === pubSig) return; d.ts = Date.now(); await C.db.collection('pets').doc(C.user.uid).set(d); pubSig = sig;
        } catch (e) {}
      }
      const pcache = {};
      async function fetchPet(uid0) {
        const c = pcache[uid0]; if (c && Date.now() - c.at < 60000) return c.d;
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) return undefined;
        const sn = await C.db.collection('pets').doc(uid0).get(); const d = sn.exists ? sn.data() : null; pcache[uid0] = { at: Date.now(), d: d }; return d;
      }
      function closeView() { const o = document.getElementById('rwPetVw'); if (o) o.remove(); const m = document.getElementById('rwPetVm'); if (m) m.remove(); }
      async function viewPet(uid0, ownerName, mini) {
        try {
          const me = window.YukoCloud && window.YukoCloud.user; if (!uid0) { if (!mini) toast('ยังดูสัตว์เลี้ยงของคนนี้ไม่ได้ค่ะ'); return; }
          let d; try { d = await fetchPet(uid0); } catch (e) { d = undefined; }
          if (d === undefined) { if (!mini) toast('ต้องล็อกอิน Cloud ถึงจะดูสัตว์เลี้ยงของคนอื่นได้ค่ะ'); return; }
          if (!d) { if (!mini) toast((ownerName || 'เจ้าของ') + ' ยังไม่มีน้องสัตว์เลี้ยงที่ซิงก์ขึ้น Cloud ค่ะ'); return; }
          if (mini && me && me.uid === uid0) return;
          ensureCss(); closeView(); const viewer = uname() || 'เพื่อน'; const lv = Math.max(0, Math.min(4, Number(d.lv) || 0)); const mk = LABEL[d.m] ? d.m : 'ok';
          const greet = 'สวัสดี ' + viewer + '! ฉันชื่อ ' + d.name + ' เป็นน้องของ ' + (d.owner || ownerName || 'เจ้าของ') + ' 💫';
          const creature = '<div class="rwpv on" data-m="' + mk + '" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd">' + SVG + '</div></div>';
          const w = document.createElement('div');
          if (mini) {
            w.id = 'rwPetVm'; w.style.cssText = 'position:fixed;left:10px;bottom:84px;z-index:9400;width:210px;animation:rwpIn .35s both';
            w.innerHTML = '<div style="position:relative;padding:8px 11px;border-radius:14px 14px 14px 4px;background:rgba(15,23,42,.95);border:1px solid rgba(125,211,252,.5);color:#fff;font-size:12px;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 18px rgba(125,211,252,.25)">' + escapeHtml(greet) + '<div style="color:#7dd3fc;font-size:10.5px;margin-top:3px">แตะเพื่อดูโปรไฟล์น้อง</div></div><div style="transform:scale(.8);transform-origin:0 0;margin-top:4px;width:92px;height:104px">' + creature + '</div>';
            w.addEventListener('click', function () { w.remove(); viewPet(uid0, ownerName, false); }); document.body.appendChild(w); setTimeout(function () { w.remove(); }, 7500); return;
          }
          const l = lv, lo = LVT[l], hi = LVT[l + 1] || (lo + 1); const bond = Number(d.bond) || 0; const pr = l >= LVT.length - 1 ? 100 : Math.max(0, Math.min(100, (bond - lo) / (hi - lo) * 100));
          w.id = 'rwPetVw'; w.style.cssText = 'position:fixed;inset:0;z-index:9400;background:rgba(2,6,23,.72);display:flex;align-items:flex-end;justify-content:center;animation:rwpIn .25s both';
          w.innerHTML = '<div style="width:100%;max-width:420px;border-radius:24px 24px 0 0;background:linear-gradient(170deg,rgba(30,27,75,.98),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.4);color:#fff;padding:18px 18px 26px;text-align:center"><div style="display:flex;justify-content:flex-end"><button type="button" data-pv="x" style="font-size:20px;padding:2px 8px">✕</button></div>' + creature
            + '<div id="rwPvB" style="margin:8px auto 0;max-width:300px;padding:8px 12px;border-radius:14px;background:rgba(99,102,241,.3);font-size:12.5px;line-height:1.5"></div>'
            + '<div style="font-size:20px;font-weight:800;margin-top:10px">' + escapeHtml(d.name) + '</div><div style="font-size:12px;color:#a5b4fc">น้องของ ' + escapeHtml(d.owner || ownerName || '') + '</div>'
            + '<div style="display:flex;justify-content:center;gap:8px;margin-top:10px;flex-wrap:wrap"><span style="padding:5px 12px;border-radius:999px;background:rgba(251,191,36,.2);font-size:12px;font-weight:800">' + RANKS[lv] + '</span><span style="padding:5px 12px;border-radius:999px;background:rgba(99,102,241,.3);font-size:12px;font-weight:800">Lv.' + (Number(d.plv) || 1) + '</span><span style="padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.1);font-size:12px">' + LABEL[mk] + '</span></div>'
            + '<div style="margin-top:14px;text-align:left;font-size:11.5px;color:#cbd5e1;display:flex;justify-content:space-between"><span>💞 สนิทกับเจ้าของ: ' + LVN[lv] + ' (ระดับ ' + lv + ')</span><span>' + Math.round(pr) + '%</span></div><div style="height:9px;border-radius:5px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:4px"><i style="display:block;height:100%;width:' + Math.round(pr) + '%;border-radius:5px;background:linear-gradient(90deg,#a78bfa,#f472b6)"></i></div>'
            + '<div style="font-size:10.5px;color:#64748b;margin-top:10px">แตะน้องเพื่อทักทาย</div></div>';
          document.body.appendChild(w); const bb = document.getElementById('rwPvB'); let i = 0; const tw = setInterval(function () { i += 2; if (!bb || !bb.isConnected) { clearInterval(tw); return; } bb.textContent = greet.slice(0, i); if (i >= greet.length) clearInterval(tw); }, 45);
          w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('[data-pv="x"]')) { w.remove(); return; } const cr = e.target.closest('.rwpv'); if (cr) { cr.classList.remove('boing'); void cr.offsetWidth; cr.classList.add('boing'); beep(520, 900); if (bb) bb.textContent = pick(['ฮิๆ ' + viewer + ' จั๊กจี้!', 'ดึ๋ง~ ยินดีที่ได้รู้จักนะ ' + viewer, 'มาเล่นกันไหม?']); } });
        } catch (e) {}
      }
      window.rwPetView = viewPet;
      window.rwPetMp = function (memberId, first) {
        try {
          const t = (state.users || []).find(function (u) { return u.id === memberId; }); if (!t || !t.cloudUid) return; const ab = document.getElementById('mpAbout'); const mod = document.getElementById('memberProfileModal'); if (!ab || !mod || mod.classList.contains('hidden')) return;
          let b = document.getElementById('rwMpPetBtn'); if (!b) { b = document.createElement('button'); b.id = 'rwMpPetBtn'; b.type = 'button'; b.style.cssText = 'display:block;width:calc(100% - 40px);margin:0 20px 10px;padding:10px 14px;border-radius:14px;font-size:13px;font-weight:800;color:#fff;background:linear-gradient(135deg,rgba(99,102,241,.55),rgba(236,72,153,.45));border:1px solid rgba(165,180,252,.5);text-align:center'; ab.parentNode.insertBefore(b, ab); b.addEventListener('click', function () { viewPet(b.getAttribute('data-uid'), b.getAttribute('data-nm'), false); }); }
          b.setAttribute('data-uid', t.cloudUid); b.setAttribute('data-nm', t.displayName || t.username || ''); b.textContent = '🐾 ดูสัตว์เลี้ยงของ ' + (t.displayName || t.username || 'คนนี้');
          if (first) viewPet(t.cloudUid, t.displayName || t.username, true);
        } catch (e) {}
      };
      const omp0 = openMemberProfile; openMemberProfile = function (id, skip) { const r = omp0.apply(this, arguments); try { setTimeout(function () { window.rwPetMp(id, !skip); }, 400); } catch (e) {} return r; };
"""
rep("      window.rwPet = { tick: tick,", view+"      window.rwPet = { tick: tick,")
rep("const APP_VERSION = '2.248.0';","const APP_VERSION = '2.249.0';")
rep("      { v: '2.248.0',","      { v: '2.249.0', date: '2026-12-20', how: ['เปิดโปรไฟล์ของคนอื่นแล้วมีปุ่ม 🐾 ดูสัตว์เลี้ยงของคนนั้น ดูชื่อน้อง แรงค์ เลเวล ความสนิทกับเจ้าของ และอารมณ์', 'น้องของเขาเด้งขึ้นมาทักทายโดยเรียกชื่อคุณ แตะน้องเพื่อทักทายกลับ', 'น้องของคุณซิงก์ข้อมูลสาธารณะ (ชื่อ เลเวล ความสนิท อารมณ์) ให้คนอื่นเห็น ไม่ส่งความจำหรือแชต'], pub: ['ดูสัตว์เลี้ยงของคนอื่นจากโปรไฟล์ได้'], items: ['ดูสัตว์เลี้ยงของเพื่อนได้ที่โปรไฟล์ พร้อมแรงค์ เลเวล และความสนิท'] },\n      { v: '2.248.0',")
open(p,'w',encoding='utf-8').write(s)
