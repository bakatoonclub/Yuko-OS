/* โปรไฟล์แสดงยศหลัก ส่วนตำแหน่งอื่นอ่านเมื่อผู้ใช้ขอดู */
(function () {
  const E = s => escapeHtml(String(s || ''));
  const ranks = () => window.RW_RANK_UI || {};
  const cache = new Map();
  let active = null;
  function button(uid) {
    return ' <button type="button" class="rwRoleBtn" data-role-card="' + E(uid) + '" aria-haspopup="dialog">ดูตำแหน่ง</button>';
  }
  async function read(uid, cloud) {
    if (cloud.user.uid === uid && cloud.confirmedRoleUid === uid) return cloud.__lastRoleData || {};
    const hit = cache.get(uid);
    if (hit && Date.now() < hit.until) return hit.data;
    const doc = await cloud.db.collection('roles').doc(uid).get();
    const data = doc.exists ? doc.data() : {};
    if (cache.size >= 100) cache.delete(cache.keys().next().value);
    cache.set(uid, { until: Date.now() + 60000, data });
    return data;
  }
  function close() {
    if (!active) return;
    const { node, origin } = active;
    active = null;
    node.remove();
    if (origin?.isConnected) origin.focus({ preventScroll: true });
  }
  async function open(uid, origin) {
    const cloud = window.YukoCloud;
    if (!cloud?.ready || !cloud.user || !cloud.db || !uid) return;
    const viewer = cloud.user.uid;
    close();
    const node = document.createElement('div');
    node.id = 'rwRolePositions';
    node.innerHTML = '<section role="dialog" aria-modal="true" aria-labelledby="rwRoleTitle"><div class="head"><h2 id="rwRoleTitle">ตำแหน่งใน RealWorld</h2><button type="button" aria-label="ปิด">✕</button></div><p class="name"></p><div class="list" aria-live="polite">กำลังโหลด…</div></section>';
    active = { node, origin };
    document.body.append(node);
    const done = node.querySelector('.head button');
    done.focus();
    node.addEventListener('click', e => { if (e.target === node || done.contains(e.target)) close(); });
    node.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Tab') { e.preventDefault(); done.focus(); }
    });
    const user = (typeof state === 'object' && state.users || []).find(x => x.cloudUid === uid);
    node.querySelector('.name').textContent = user?.displayName || user?.username || 'สมาชิก RealWorld';
    const panel = node.querySelector('.list');
    try {
      const data = await read(uid, cloud);
      if (active?.node !== node || cloud.user?.uid !== viewer) return;
      const r = ranks();
      const current = window.rwRankOf?.(uid);
      const main = ['owner', 'banned', 'suspended'].includes(current) ? current : data.role === 'owner' ? '' : (data.role || current);
      const secondary = ['suspended', 'banned'].includes(main) ? [] : [...new Set(Array.isArray(data.titles) ? data.titles : [])]
        .filter(k => Object.hasOwn(r, k) && k !== main && !['owner', 'suspended', 'banned'].includes(k)).slice(0, 8);
      const cards = [main, ...secondary];
      panel.innerHTML = cards.map((key, i) => {
        const meta = Object.hasOwn(r, key) ? r[key] : ['👤 สมาชิก', '#6366f1', '#fff'];
        return '<div class="role" style="--accent:' + meta[1] + ';--delay:' + i * 45 + 'ms"><span>' +
          E(meta[0]) + '</span><small>' + (i === 0 ? 'ยศหลัก' : 'ตำแหน่งรอง') + '</small></div>';
      }).join('');
    } catch (e) {
      panel.textContent = 'โหลดตำแหน่งไม่ได้ เปิดอีกครั้งเพื่อลองใหม่';
    }
  }
  function activate(e) {
    const target = e.target.closest?.('[data-role-card]');
    if (!target || (e.type === 'keydown' && (target.tagName === 'BUTTON' || !['Enter',' '].includes(e.key)))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    open(target.dataset.roleCard, target);
  }
  document.addEventListener('click', activate, true);
  document.addEventListener('keydown', activate, true);
  window.addEventListener('yukocloud:auth', () => { cache.clear(); close(); });
  window.addEventListener('yukocloud:linked', () => { cache.clear(); close(); });
  window.rwRolePositions = { button, open, forget: uid => cache.delete(uid) };
  const css = document.createElement('style');
  css.textContent = '.rwRoleBtn{padding:4px 10px;border:1px solid #a5b4fc55;border-radius:20px;font-size:12px;color:#c7d2fe}.yuko-rank[data-role-card]{cursor:pointer}' +
    '#rwRolePositions{position:fixed;inset:0;z-index:2147482100;display:grid;place-items:center;padding:16px;background:#090b16ad;backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);color:#f8fafc}' +
    '#rwRolePositions section{width:min(100%,420px);max-height:85dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #a5b4fc55;border-radius:28px;padding:20px;background:radial-gradient(ellipse at top,#343254,#171820 68%);box-shadow:0 24px 80px #07081299}' +
    '#rwRolePositions .head{display:flex;align-items:center;justify-content:space-between;gap:12px}#rwRolePositions h2{font-size:20px;font-weight:800;margin:0}#rwRolePositions .head button{width:44px;height:44px;border-radius:50%;background:#ffffff13}' +
    '#rwRolePositions .name{margin:0 0 16px;color:#cbd5e1;font-size:14px;overflow-wrap:anywhere}#rwRolePositions .list{display:grid;gap:9px}' +
    '#rwRolePositions .role{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:55px;padding:10px 14px;border-radius:17px;border:1px solid #ffffff29;background:#181923;overflow:hidden;animation:rwRoleIn .24s var(--delay) both}' +
    '#rwRolePositions .role::before{content:"";position:absolute;z-index:-1;inset:0;background:var(--accent);opacity:.29}#rwRolePositions .role span{font-weight:800}#rwRolePositions small{white-space:nowrap;color:#e0e7ff;font-size:11px}' +
    '@keyframes rwRoleIn{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){#rwRolePositions .role{animation:none}}';
  document.head.append(css);
})();
