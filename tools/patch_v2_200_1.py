p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("toggle('rw-lite', !!(window.rwDev && window.rwDev.tier === 'low' && !window.rwDev.declined))","toggle('rw-lite', !!(window.rwPerfCfg && window.rwPerfCfg.autoTune === true && window.rwDev && window.rwDev.tier === 'low' && !window.rwDev.declined))")
rep("if (d.exists) window.rwPerfCfg = d.data(); } catch (e) {} }","if (d.exists) window.rwPerfCfg = d.data(); applyLite(); } catch (e) {} }")
rep("const rc = (window.rwPerfCfg || {})[(window.rwDev && window.rwDev.tier) || 'mid'];","const rc = (window.rwPerfCfg && window.rwPerfCfg.autoTune === true) ? (window.rwPerfCfg || {})[(window.rwDev && window.rwDev.tier) || 'mid'] : null;")
rep("""'<div style="margin-top:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,.05)"><div style="font-weight:800;color:#fff;margin-bottom:4px">⚙️ บิตเรตไลฟ์ตามระดับ (kbps) — ใช้กับทุกเครื่อง</div>'""","""'<div style="margin-top:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,.05)"><label style="display:flex;justify-content:space-between;align-items:center;font-weight:800;color:#fff;margin-bottom:8px">🚦 ปรับประสิทธิภาพอัตโนมัติตามเครื่อง<input id="rwDsAuto" type="checkbox" ' + (cf.autoTune === true ? 'checked' : '') + ' style="width:22px;height:22px"></label><div style="font-size:11px;color:#94a3b8;margin-bottom:8px">ปิดอยู่ = เก็บข้อมูลอย่างเดียว ยังไม่ปรับอะไร (เปิดเมื่อพร้อมสั่งปรับ)</div><div style="font-weight:800;color:#fff;margin-bottom:4px">⚙️ บิตเรตไลฟ์ตามระดับ (kbps)</div>'""")
rep("set({ low: { br: g('low') }, mid: { br: g('mid') }, high: { br: g('high') }, updatedAt: Date.now() });","set({ autoTune: !!$('rwDsAuto').checked, low: { br: g('low') }, mid: { br: g('mid') }, high: { br: g('high') }, updatedAt: Date.now() });")
rep("const APP_VERSION = '2.200.0';","const APP_VERSION = '2.200.1';")
rep("      { v: '2.200.0',","      { v: '2.200.1', date: '2026-12-20', how: ['แอดมินเปิด/ปิด ปรับประสิทธิภาพอัตโนมัติ ได้ที่ เมนู › สเป็กเครื่องผู้ใช้ (ปิดไว้เป็นค่าเริ่มต้น)'], pub: ['เก็บสเป็กเครื่องเท่าที่จำเป็นเพื่อวิเคราะห์ก่อน ยังไม่ปรับอะไรจนกว่าเจ้าของระบบสั่งเปิด'], items: ['config/perf.autoTune gate: rw-lite + lvTier remote br'] },\n      { v: '2.200.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.200.0**","**v2.200.1**",1).rstrip('\n')+"\n- v2.200.1: สวิตช์ autoTune (ปิดเป็นค่าเริ่มต้น) — เก็บสเป็กก่อน ปรับเมื่อเจ้าของสั่ง\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
