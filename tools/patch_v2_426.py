from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b)
rep("const APP_VERSION = '2.425.0';", "const APP_VERSION = '2.426.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.426.0', date: '2026-12-22', pub: ['ปรับคุณภาพวิดีโออัตโนมัติตามเครื่อง เครือข่าย และโหมดประหยัดข้อมูล', 'ปรับบิตเรตไลฟ์และเพิ่มข้อมูลความลื่นแยกกลุ่มในรายงานผู้ดูแล', 'โพสต์แชร์แสดงเจ้าของต้นฉบับข้ามเครื่องได้'], dev: ['Delivery caps low/mid/high at 0.7/1.5/3 Mbps; In-App capped to mid in auto mode; per-peer live upload budget; idle RAF FPS distinguished from scroll jank; sharedFrom metadata round trip'], items: [] },""")
rep('    function cldUrl(publicId)',Path('tools/media_policy_v2426.js').read_text()+'\n    function cldUrl(publicId)')
rep('<video src="${p.media.src}" controls playsinline preload="metadata"', '<video src="${rwVideoDeliveryUrl(p.media.src)}" controls playsinline preload="metadata"')
rep("const Q = { '360':", "const Q = { 'auto': '', '360':")
rep("const LAB = { '360':", "const LAB = { 'auto': 'อัตโนมัติ • ตามเครื่องและเครือข่าย', '360':")
rep("const pref = () => { let q = '720'; try { q = localStorage.getItem('yuko_vq') || '720'; } catch (e) {} if (q === 'h265' && !can265) q = '720'; return Q[q] ? q : '720'; };", "const pref = () => { let q = 'auto'; try { q = localStorage.getItem('yuko_vq') || 'auto'; } catch (e) {} if (q === 'h265' && !can265) q = 'auto'; return Object.prototype.hasOwnProperty.call(Q,q) ? q : 'auto'; };")
rep("const curQ = (url) => { const m = RX.exec(url); if (!m) return ''; const f = Object.keys(Q).find(k => Q[k] === m[2]); return f || '720'; };", "const curQ = (url) => { const m = RX.exec(url); if (!m) return ''; if (m[2] === rwMediaPolicy().transform) return 'auto'; return Object.keys(Q).find(k => Q[k] === m[2]) || '720'; };")
rep("m[1] + Q[q] + '/' + m[3] + '.mp4'", "m[1] + (q === 'auto' ? rwMediaPolicy().transform : Q[q]) + '/' + m[3] + '.mp4'")
rep("if (want !== '720' && curQ(v.getAttribute('src')) !== want) switchQ(v, want);", "if (curQ(v.getAttribute('src')) !== want) switchQ(v, want);")
# Respect explicit manual quality. Automatic live bitrate observes active peer budget.
old="return q ? Object.assign(t, q, { max: lvQSel() === '1080' ? Math.min(b.max, 3) : b.max }, rc && rc.br ? { br: Math.max(rc.br, q.br) } : {}) : t;"
new="""if (q) return Object.assign(t, q, { max: lvQSel() === '1080' ? Math.min(b.max, 3) : b.max });
        const policy = rwMediaPolicy();
        const peers = Math.max(1, Object.values(LV.pcs || {}).filter(pc => pc && pc.connectionState !== 'closed' && pc.connectionState !== 'failed').length);
        const br = Math.min(Number(t.br) || policy.liveBitrate, policy.liveBitrate, Math.floor(policy.totalLiveBitrate / peers));
        return Object.assign(t, { br: Math.max(250000, br), fps: Math.min(t.fps,policy.fps), s: Math.min(t.s,policy.width), w: Math.min(t.w,policy.width), h: Math.min(t.h,Math.round(policy.width*16/9)) });"""
rep(old,new)
# Performance diagnostics stay inside the already permitted devices.live map.
rep("live: window.__rwLiveStat || null, at: Date.now()", "live: Object.assign({}, window.__rwLiveStat || {}, { perf: rwPerformanceSnapshot() }), at: Date.now()")
rep("      async function refresh() { const o = await probe();", """      function rwPerformanceSnapshot() {
        const r = window.rwPerf && window.rwPerf.report ? window.rwPerf.report() : null;
        const policy = rwMediaPolicy();
        return { schema:1, fpsMeasure:'idle-raf', scrollSamples:r ? r.samples : 0, scrollJankPct:r ? r.jankPct : null, mediaTier:policy.tier, deliveryKbps:Math.round(policy.bitrate/1000), inApp:policy.inApp };
      }
      async function refresh() { const o = await probe();""")
# Auto tune live runtime recalculates bitrate through existing sender update loop.
# Group display/export reports sample sizes and separates idle FPS from jank.
rep("tierSummary.innerHTML = '<b>FPS แยกตามระดับเครื่อง</b>' + tierStats;", """const cohorts = {};
          rows.forEach(r => { const k = [r.os || '?',r.tier || '?',r.via || 'ไม่ทราบ'].join(' / '); (cohorts[k] || (cohorts[k]=[])).push(r); });
          const cohortLines = Object.entries(cohorts).map(([key,rs]) => {
            const fps = rs.map(r=>Number(r.fps)).filter(v=>v>0).sort((a,b)=>a-b);
            const median = fps.length ? (fps[Math.floor((fps.length-1)/2)]+fps[Math.ceil((fps.length-1)/2)])/2 : null;
            const samples = rs.map(r=>r.live && r.live.perf).filter(p=>p && p.scrollSamples>=3 && Number.isFinite(p.scrollJankPct));
            const jank = samples.length ? Math.round(samples.reduce((n,p)=>n+p.scrollJankPct,0)/samples.length) : null;
            return key+' · n='+rs.length+' · idle FPS median='+(median===null?'ไม่มีข้อมูล':median.toFixed(1))+' (n='+fps.length+') · scroll jank='+(jank===null?'ไม่มีตัวอย่าง':jank+'% (n='+samples.length+')');
          });
          tierSummary.innerHTML = '<b>FPS แยกตามระดับเครื่อง (วัด RAF ขณะว่าง)</b>' + tierStats + '<hr><b>กลุ่ม OS / ระดับ / ช่องทางเปิด</b><div>' + cohortLines.map(escapeHtml).join('<br>') + '</div><p>ข้อมูลแต่ละกลุ่มอาจมีน้อย และอุปกรณ์หนึ่งบัญชีอาจแทนที่ข้อมูลเดิม</p>';""")
rep("'GPU: ' + top(r => r.gpu, 6), '',", "'GPU: ' + top(r => r.gpu, 6), 'กลุ่มประสิทธิภาพ:', ...cohortLines, 'หมายเหตุ: FPS เป็นการวัด RAF ขณะว่าง ไม่ใช่ FPS ขณะเลื่อนหรือเล่นวิดีโอ', '',")
# Imported reposts retain original-author identity by cloud UID, not a sender-local ID.
rep("const sig = [priv, p.adult ? 1 : 0,", "const sig = [JSON.stringify(p.sharedFrom || null), priv, p.adult ? 1 : 0,")
anchor="const body = { authorUid: uid, ts: Number(p.ts)"
rep(anchor, """const sfUser = p.sharedFrom && (state.users || []).find(u => u.id === p.sharedFrom.authorId);
            const sharedFrom = p.sharedFrom ? { id:(() => { const original = (state.feedPosts || []).find(x=>x.id===p.sharedFrom.id); return String(original && !original.cloud && sfUser && sfUser.cloudUid ? sfUser.cloudUid+'_'+original.id : p.sharedFrom.id || '').slice(0,160); })(), authorUid:String(p.sharedFrom.authorUid || (sfUser && sfUser.cloudUid) || '').slice(0,128), authorName:String(p.sharedFrom.authorName || '').slice(0,100) } : null;
            const body = { ...(sharedFrom ? { sharedFrom } : {}), authorUid: uid, ts: Number(p.ts)""")
rep("        const __mi = Array.isArray(m.mitems)", """        let sharedFrom = null;
        if (m.sharedFrom && typeof m.sharedFrom === 'object' && typeof m.sharedFrom.id === 'string') {
          let originalUser = null;
          if (typeof m.sharedFrom.authorUid === 'string' && m.sharedFrom.authorUid) {
            try { originalUser = (state.users || []).find(x=>x.cloudUid===m.sharedFrom.authorUid) || await localUserForUid(m.sharedFrom.authorUid,false); } catch(e) {}
          }
          sharedFrom = { id:m.sharedFrom.id.slice(0,160), authorUid:String(m.sharedFrom.authorUid || '').slice(0,128), authorId:originalUser ? originalUser.id : '', authorName:originalUser ? originalUser.displayName || originalUser.username : String(m.sharedFrom.authorName || '').slice(0,100), authorAvatar:originalUser ? originalUser.avatar || '' : '' };
        }
        const __mi = Array.isArray(m.mitems)""")
rep("p = { id: d.id, cloud: true, authorId: u.id,", "p = { id: d.id, cloud: true, sharedFrom, authorId: u.id,")
rep("const before = [p.text, p.privacy, p.location,", "const before = [JSON.stringify(p.sharedFrom), p.text, p.privacy, p.location,")
rep("p.text = m.text || ''; p.privacy = m.privacy || 'public';", "p.sharedFrom = sharedFrom; p.text = m.text || ''; p.privacy = m.privacy || 'public';")
rep("return before !== [p.text, p.privacy, p.location,", "return before !== [JSON.stringify(p.sharedFrom), p.text, p.privacy, p.location,")
p.write_text(s)
