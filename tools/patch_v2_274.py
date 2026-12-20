p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("    // ===== v2.272 ระบบผู้ติดตาม", open('tools/hl_module.js',encoding='utf-8').read()+"    // ===== v2.272 ระบบผู้ติดตาม")
# posts rehydrate
rep("      let postQ = Promise.resolve();","""      /* v2.274 กู้รูป/คลิปของโพสต์คนอื่นที่ถูกตัดออกตอนเก็บในเครื่อง (__slimState) — ดึงจากคลาวด์ทีละชุด */
      C.rehydratePosts = async function () {
        if (!myUid() || !C.db || C.__rehy) return 0; C.__rehy = true; let n = 0;
        try {
          const list = state.feedPosts || [];
          list.forEach(function (p) { if (p && p.cloud && p.media && p.media.type === 'video' && !p.media.src && p.media.vurl) { p.media.src = p.media.vurl; n++; } });
          const need = list.filter(function (p) { return p && p.cloud && p.media && !p.media.src && !p.media.pendingVideo && !p.__gone && (p.media.type === 'image' || p.media.type === 'album') && p.id; }).slice(0, 24);
          for (let i = 0; i < need.length; i += 4) {
            await Promise.all(need.slice(i, i + 4).map(async function (p) {
              try { const sn = await C.db.collection('posts').doc(p.id).get(); if (!sn.exists) { p.__gone = 1; return; } if (await importPostDoc(sn)) n++; if (!(p.media && p.media.src)) p.__gone = 1; } catch (e) { p.__gone = 1; }
            }));
          }
          if (n) { try { saveState(); } catch (e) {} try { renderFeedPosts(); } catch (e) {} try { if (window.rwCosRefresh) window.rwCosRefresh(); } catch (e) {} }
        } finally { C.__rehy = false; }
        return n;
      };
      let postQ = Promise.resolve();""")
rep("Promise.resolve().then(() => C.restoreMyPosts()).catch(() => {}).then(() => { try { C.mirrorPosts(); } catch (e) {} }); }, 3000);","Promise.resolve().then(() => C.restoreMyPosts()).catch(() => {}).then(() => { try { C.mirrorPosts(); } catch (e) {} }).then(() => C.rehydratePosts()).catch(() => {}); }, 3000); setTimeout(() => { try { C.rehydratePosts(); } catch (e) {} }, 20000);")
# pet publish robust
rep("      setTimeout(function () { if (S) pushPub(); }, 8000); setInterval(function () { if (S && !document.hidden) pushPub(); }, 60000);",
"""      setTimeout(function () { if (S) pushPub(); }, 8000); setInterval(function () { if (S && !document.hidden) pushPub(); }, 60000);
      /* v2.274 กันน้องไม่ขึ้นคลาวด์: ลองซ้ำทุก 20 วิจนกว่าสำเร็จ + ส่งใหม่เมื่อล็อกอิน/ผูกคลาวด์ */
      let pubOk = false; const pushPub0 = pushPub; pushPub = async function () { await pushPub0(); if (!window.__rwPetPubErr && pubSig) pubOk = true; };
      setInterval(function () { if (S && !pubOk && !document.hidden) pushPub(); }, 20000);
      window.addEventListener('yukocloud:auth', function () { pubSig = ''; pubOk = false; setTimeout(function () { if (S) pushPub(); }, 3500); });
      window.addEventListener('yukocloud:linked', function () { pubSig = ''; pubOk = false; setTimeout(function () { if (S) pushPub(); }, 3500); });""")
rep("if (!d) { if (!mini) toast((ownerName || 'เจ้าของ') + ' ยังไม่มีน้องสัตว์เลี้ยงที่ซิงก์ขึ้น Cloud ค่ะ'); return; }","if (!d) { if (!mini) toast((ownerName || 'เจ้าของ') + ' ยังไม่ได้เปิดน้องในแอปเวอร์ชันล่าสุด ให้เจ้าของเปิดแอปแล้วกดเปิดน้องสักครั้ง น้องจะขึ้นให้ทุกคนเห็นค่ะ 🐾'); return; }")
# species brightness floor
rep("hue: r[3] - 200, sat: r[4], br: r[5],","hue: r[3] - 200, sat: r[4], br: Math.max(0.8, r[5]),")
rep("const APP_VERSION = '2.273.1';","const APP_VERSION = '2.274.0';")
rep("      { v: '2.273.1', date: '2026-12-20',","      { v: '2.274.0', date: '2026-12-20', how: ['สำรองไฮไลต์ขึ้นคลาวด์และกู้กลับอัตโนมัติถ้าข้อมูลในเครื่องหาย', 'กู้รูปและคลิปของโพสต์ที่ไม่แสดง (รวมหน้าคอสเพลย์) จากคลาวด์', 'น้องสัตว์เลี้ยงส่งขึ้นคลาวด์ซ้ำจนสำเร็จ เพื่อนเข้าดูโปรไฟล์แล้วเห็นน้องออกมาต้อนรับ และแก้สีน้องที่มืดเป็นสีดำ'], pub: ['กู้ไฮไลต์ รูปโพสต์ และน้องสัตว์เลี้ยงให้คนอื่นเห็น'], items: ['กู้ไฮไลต์และรูปโพสต์ที่หายกลับมา และน้องสัตว์เลี้ยงขึ้นให้เพื่อนเห็นแน่นอนขึ้น'] },\n      { v: '2.273.1', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
