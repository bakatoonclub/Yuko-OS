/* v2.615 มือถือที่เปิด "เว็บไซต์สำหรับเดสก์ท็อป" (Chrome Android): เบราว์เซอร์บังคับหน้ากว้าง 980 แล้วย่อ ตัวหนังสือจึงจิ๋ว และแก้ด้วย viewport ไม่ได้
   ทางแก้: เปิดแอปในกรอบที่กว้างเท่าจอจริงแล้วขยายให้เต็มจอ แอปจึงใช้หน้าตามือถือปกติทุกหน้า ทั้งเกมและน้อง • อยู่บนสุดของ head ก่อนโหลดอะไร • ปิดได้: localStorage rw_fit=0 • ตรวจ: deskfit_check */
(function () {
  try {
    var W = window, inner = W.self !== W.top && W.name === 'rwfit' && W.top.__rwShell === 1; /* เว็บอื่นเอาไปฝังจะอ่าน top ไม่ได้ = ไม่ผ่าน */ if (inner) { W.__rwFit = 1; return; } if (W.self !== W.top || localStorage.getItem('rw_fit') === '0') return;
    var touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer:coarse)').matches && !matchMedia('(hover:hover) and (pointer:fine)').matches, sw = Math.min(screen.width, screen.height), real = function () { var orientation = screen.orientation?.type;
      var landscape = orientation ? orientation.startsWith('landscape') : screen.width > screen.height;
      return landscape ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height); };
    if (!touch || !(sw >= 280 && sw < 600) || W.innerWidth < real() * 1.12) return; W.__rwShell = 1; W.stop();
    document.documentElement.innerHTML = '<head><meta charset="utf-8"><title>RealWorld</title><meta name="theme-color" content="#090d16"><style>html,body{margin:0;height:100%;overflow:hidden;background:#090b14;touch-action:none;-webkit-text-size-adjust:100%;text-size-adjust:100%}iframe{position:fixed;left:0;top:0;border:0;transform-origin:0 0;background:#090b14}</style></head><body><iframe name="rwfit" title="RealWorld" allow="camera; microphone; autoplay; fullscreen; clipboard-read; clipboard-write; display-capture; geolocation; web-share; screen-wake-lock; accelerometer; gyroscope; publickey-credentials-get; publickey-credentials-create; identity-credentials-get; payment" allowfullscreen></iframe></body>';
    var f = document.querySelector('iframe'), fit = function () { var v = W.visualViewport, iw = W.innerWidth, ih = v && Math.abs(v.scale - 1) < .02 ? v.height : W.innerHeight, w = Math.min(real(), iw), k = iw / w; f.style.width = Math.round(w) + 'px'; f.style.height = Math.ceil(ih / k) + 'px'; f.style.transform = 'scale(' + k + ')'; };
    fit(); f.src = location.href; W.addEventListener('resize', fit); if (W.visualViewport) W.visualViewport.addEventListener('resize', fit); W.addEventListener('orientationchange', function () { setTimeout(fit, 250); });
    f.addEventListener('load', function () { try { f.contentWindow.focus(); document.title = f.contentDocument.title; } catch (e) {} });
  } catch (e) {}
})();
