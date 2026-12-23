/* v2.622 ฟีดแท็บเล็ต (iPad / Android แท็บเล็ต): โพสต์พอดีจอ + ปัดแล้วล็อกตำแหน่งทีละการ์ด
   รูปจัตุรัส/แนวตั้งวางซ้าย ข้อความกับปุ่มอยู่ขวา (จุดเดียวกับเดสก์ท็อป y-split ปรับเกณฑ์ใน index "tabWide") • รูปและคลิปสูงไม่เกินจอ
   ล็อก = scroll-snap proximity ของเบราว์เซอร์เอง ไม่ใช้ JS ขยับ จึงไม่กระตุก • พิมพ์อยู่ปิดชั่วคราว (html.rwTy) กันจอกระโดดตามคีย์บอร์ด • ตรวจ: tabfeed_check */
(function () {
  if (window.__rwTf) return; window.__rwTf = 1; var H = document.documentElement, L = ':is(#feedPostsList,#pfTimelinePosts,#mpPostsList,#rwReelsList)', c = document.createElement('style'); c.id = 'rwTfCss';
  c.textContent = 'html.rw-tablet ' + L + ' article:not(.y-split) .y-media1:not(.rwPortrait)>:is(img,video){width:auto!important;max-width:100%!important;height:auto!important;max-height:max(280px,calc(100dvh - 330px))!important;margin:0 auto;object-fit:contain!important;aspect-ratio:auto}'
    + 'html.rw-tablet ' + L + ' article.y-split .y-media-col>:is(img,video){max-height:max(280px,calc(100dvh - 130px))!important}'
    + 'html.rw-tablet ' + L + ' .y-media1.rwPortrait>img{max-height:max(280px,calc(100dvh - 330px))!important}'
    + 'html.rw-tablet.rwShellS:not(.rwTy) main{scroll-snap-type:y proximity;scroll-padding:10px 0 12px}html.rw-tablet:not(.rwShellS):not(.rwTy){scroll-snap-type:y proximity;scroll-padding:calc(74px + env(safe-area-inset-top)) 0 90px}'
    + 'html.rw-tablet #feedPostsList>article{scroll-snap-align:start}';
  document.head.appendChild(c);
  function ty(e) { var t = e.target, on = e.type === 'focusin' && t && /^(INPUT|TEXTAREA)$/.test(t.tagName); if (H.classList.contains('rw-tablet') && H.classList.contains('rwTy') !== !!on) H.classList.toggle('rwTy', !!on); }
  document.addEventListener('focusin', ty); document.addEventListener('focusout', ty);
})();
