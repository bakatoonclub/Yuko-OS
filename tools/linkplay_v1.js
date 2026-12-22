/* v2.543 เล่นลิงก์ในแอปได้เลย: การ์ดพรีวิวมีปุ่ม “เล่น/ดูที่นี่” ใช้ตัวเล่นทางการของแต่ละเว็บ (เฉพาะเนื้อหาสาธารณะ) */
(function () {
  if (window.__rwLinkPlay) return; window.__rwLinkPlay = 1;
  function info(u) {
    try {
      var x = new URL(u), h = x.hostname.replace(/^(www|m|music|mobile|web)\./, ''), p = x.pathname, m;
      if (h === 'youtu.be' || h === 'youtube.com') { var id = h === 'youtu.be' ? p.slice(1) : x.searchParams.get('v') || (/^\/(shorts|live)\/([^/?]+)/.exec(p) || [])[2] || ''; if (/^[\w-]{11}$/.test(id)) return { t: '▶ ดูวิดีโอที่นี่', src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0', r: '16/9', thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg' }; }
      if (h === 'tiktok.com' && (m = /\/video\/(\d{10,25})/.exec(p))) return { t: '▶ ดูคลิปที่นี่', src: 'https://www.tiktok.com/player/v1/' + m[1] + '?autoplay=1', r: '9/16' };
      if (h === 'vimeo.com' && (m = /^\/(\d+)/.exec(p))) return { t: '▶ ดูวิดีโอที่นี่', src: 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1', r: '16/9' };
      if (h === 'open.spotify.com' && (m = /\/(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/.exec(p))) return { t: '♫ ฟังที่นี่', src: 'https://open.spotify.com/embed/' + m[1] + '/' + m[2], px: m[1] === 'track' || m[1] === 'episode' ? 152 : 352 };
      if (h === 'soundcloud.com' && p.split('/').filter(Boolean).length >= 2) return { t: '♫ ฟังที่นี่', src: 'https://w.soundcloud.com/player/?auto_play=true&url=' + encodeURIComponent('https://soundcloud.com' + p), px: 166 };
      if (h === 'instagram.com' && (m = /^\/(p|reel|tv)\/([\w-]+)/.exec(p))) return { t: '◎ ดูโพสต์ที่นี่', src: 'https://www.instagram.com/' + m[1] + '/' + m[2] + '/embed', px: 520 };
      if (h === 'facebook.com' || h === 'fb.watch' || h === 'fb.com') {
        var enc = encodeURIComponent(u), fb = 'https://www.facebook.com/plugins/';
        if (h === 'fb.watch' || /\/(videos|watch|reel)\b|\/share\/[vr]\//.test(p)) return { t: '▶ ดูคลิปที่นี่', src: fb + 'video.php?autoplay=true&show_text=false&href=' + enc, r: /reel|\/share\/r\//.test(p) ? '9/16' : '16/9' };
        if (/\/(posts|photos?|permalink\.php|photo\.php|story\.php)\b|\/share\/p\//.test(p)) return { t: 'f ดูโพสต์ที่นี่', src: fb + 'post.php?show_text=true&width=340&href=' + enc, px: 480 };
        var seg = p.split('/').filter(Boolean);
        if (seg.length === 1 && seg[0] !== 'profile.php' && seg[0] !== 'share') return { t: 'f ดูเพจที่นี่', src: fb + 'page.php?tabs=timeline&width=340&height=420&small_header=false&href=' + enc, px: 420, note: 'ถ้าว่าง แปลว่าเป็นโปรไฟล์ส่วนตัว (Facebook ไม่ให้แสดงนอกเว็บ)' };
        if (seg[0] === 'profile.php' || seg[0] === 'people') return { note: 'โปรไฟล์ส่วนตัว: Facebook ไม่อนุญาตให้ดึงรูป/ข้อมูลมาแสดงนอก Facebook' };
      }
    } catch (e) {}
    return null;
  }
  function stop() { document.querySelectorAll('.rwEmb').forEach(function (b) { b.remove(); }); }
  function dress(card) {
    var u = card.getAttribute('href'), i = info(u); card.__rwLp = 1; if (!i) return;
    var yt = i.thumb && !card.classList.contains('rwYt');
    if (yt && !card.querySelector('.th')) { var th = document.createElement('div'); th.className = 'th'; th.style.backgroundImage = 'url("' + i.thumb + '")'; th.innerHTML = '<span class="pl">▶</span>'; card.insertBefore(th, card.firstChild); }
    var row = document.createElement('div'); row.className = 'rwLpRow';
    if (i.src) { var b = document.createElement('button'); b.type = 'button'; b.textContent = i.t; b.__rw = i; row.appendChild(b); }
    if (!i.src && i.note) { var s = document.createElement('small'); s.textContent = i.note; row.appendChild(s); }
    if (row.firstChild) card.insertAdjacentElement('afterend', row);
  }
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.rwLpRow button'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
    var row = b.parentNode, i = b.__rw, open = row.nextElementSibling && row.nextElementSibling.classList.contains('rwEmb'); stop(); if (open || !i) return;
    try { if (window.rwPlayer) window.rwPlayer.pause(); } catch (er) {}
    document.querySelectorAll('video,audio').forEach(function (v) { try { v.pause(); } catch (er) {} });
    var box = document.createElement('div'); box.className = 'rwEmb';
    var f = document.createElement('iframe'); f.src = i.src; f.title = 'ตัวเล่นลิงก์'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.style.cssText = i.px ? 'height:' + i.px + 'px' : 'aspect-ratio:' + i.r + (i.r === '9/16' ? ';max-height:70dvh;width:auto;margin:0 auto' : '');
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '✕ ปิด'; x.addEventListener('click', function (ev) { ev.stopPropagation(); box.remove(); });
    box.appendChild(f); if (i.note) { var s = document.createElement('small'); s.textContent = i.note; box.appendChild(s); } box.appendChild(x); row.insertAdjacentElement('afterend', box);
  }, true);
  setInterval(function () { if (!document.hidden) document.querySelectorAll('a.rwLpv').forEach(function (c) { if (!c.__rwLp) dress(c); }); }, 1000);
  var css = document.createElement('style'); css.id = 'rwLpRowCss';
  css.textContent = '.rwLpRow{margin:4px 0 2px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.rwLpRow button{padding:7px 14px;border-radius:99px;font-size:12px;font-weight:800;color:#fff;background:linear-gradient(135deg,#6366f1,#ec4899)}.rwLpRow small,.rwEmb small{font-size:10.5px;color:#94a3b8;line-height:1.5}.rwEmb{margin:4px 0 8px;display:flex;flex-direction:column;gap:5px;white-space:normal}.rwEmb iframe{width:100%;border:0;border-radius:14px;background:#000}.rwEmb>button{align-self:flex-end;font-size:11.5px;font-weight:700;color:#cbd5e1;padding:4px 8px}';
  document.head.appendChild(css);
})();
