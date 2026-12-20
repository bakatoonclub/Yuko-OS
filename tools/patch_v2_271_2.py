p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""if (tab === 'chat') body = '<div id="rwPetLog" style="max-height:150px;overflow:auto;display:flex;flex-direction:column">'""","""if (tab === 'chat') body = '<div id="rwPetLog" style="flex:1 1 auto;min-height:0;overflow:auto;display:flex;flex-direction:column">'""")
rep("""</div><div style="font-size:10px;color:#64748b;margin-top:5px">🤖 น้องคิดคำตอบเองด้วย AI (ข้อความที่พิมพ์ส่งไปประมวลผลที่ Cloudflare AI) ปิดได้ที่ ลูกเล่น & ธีม • น้องจำได้ ' + ((S.mem && S.mem.facts.length) || 0) + ' เรื่องเกี่ยวกับคุณ</div>';""","""</div>';""")
rep("""          + bars() + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px"><button type="button" class="bt" data-pa="feed">""","""          + (tab === 'chat' ? '' : bars() + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px"><button type="button" class="bt" data-pa="feed">""")
rep("""<button type="button" class="bt" data-pa="med"' + (S.sick ? '' : ' disabled') + '>💊 ให้ยา</button></div>'
          + '<div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="tb'""","""<button type="button" class="bt" data-pa="med"' + (S.sick ? '' : ' disabled') + '>💊 ให้ยา</button></div>') + '<div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="tb'""")
rep("""</div><div style="margin-top:6px">' + body + '</div>'
          + '<div style="margin-top:10px;font-size:10.5px;color:#64748b;text-align:center">ชุดเริ่มต้นฟรี: เบาะนอน • บ้านหลังเล็ก • อาหาร ไปช้อปได้ที่ปุ่ม 🛍️ ตลาด</div>';
        const r = el.getBoundingClientRect()""","""</div><div style="margin-top:6px;' + (tab === 'chat' ? 'flex:1 1 auto;min-height:0;display:flex;flex-direction:column' : '') + '">' + body + '</div>'
          + (tab === 'chat' ? '' : '<div style="margin-top:10px;font-size:10.5px;color:#64748b;text-align:center">ชุดเริ่มต้นฟรี: เบาะนอน • บ้านหลังเล็ก • อาหาร ไปช้อปได้ที่ปุ่ม 🛍️ ตลาด</div>');
        p.classList.toggle('cf', tab === 'chat');
        if (tab === 'chat') { p.style.left = ''; p.style.top = ''; const lg0 = document.getElementById('rwPetLog'); if (lg0) lg0.scrollTop = lg0.scrollHeight; return; }
        const r = el.getBoundingClientRect()""")
rep("        + '#rwPetPnl{position:fixed;","        + '#rwPetPnl.cf{left:10px!important;right:10px!important;width:auto!important;max-width:640px;margin:0 auto;top:calc(var(--rw-top,56px) + 8px)!important;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);max-height:none!important;display:flex;flex-direction:column;overflow:hidden}'\n        + '#rwPetPnl{position:fixed;")
rep("const APP_VERSION = '2.271.1';","const APP_VERSION = '2.271.2';")
rep("      { v: '2.271.1', date: '2026-12-20',","      { v: '2.271.2', date: '2026-12-20', how: ['หน้าต่างคุยกับน้องขยายเต็มจอ เหลือแต่แชต คลีนและเรียบง่าย ไม่มีข้อความอธิบายเรื่อง AI'], pub: ['แชตกับน้องเต็มหน้าจอ แบบมินิมอล'], items: ['แชตกับน้องขยายเต็มจอ เรียบง่าย ไม่มีข้อความรบกวน'] },\n      { v: '2.271.1', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
