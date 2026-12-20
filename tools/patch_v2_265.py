p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.265 แถบเลื่อน (scrollbar) สไตล์เดียวกันทั้งแอป + หน้าต่างกว้างขึ้นบนเดสก์ท็อป =====
    (function () {
      const st = document.createElement('style'); st.id = 'rwScroll265';
      st.textContent = '*::-webkit-scrollbar{width:10px;height:10px}*::-webkit-scrollbar-track{background:rgba(15,23,42,.35);border-radius:99px}*::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#818cf8,#c084fc 60%,#f472b6);border-radius:99px;border:2px solid rgba(11,16,32,.85)}*::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,#a5b4fc,#d8b4fe 60%,#f9a8d4)}*::-webkit-scrollbar-corner{background:transparent}'
        + '@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:#a78bfa rgba(15,23,42,.45)}}'
        + '.no-scrollbar::-webkit-scrollbar{display:none}'
        /* หน้าต่างกว้างตามจอเดสก์ท็อป */
        + '@media(min-width:900px){#rwMk .mkc{width:min(1040px,94vw)}#rwMk .mkg{grid-template-columns:repeat(auto-fill,minmax(176px,1fr))}#rwQs .qp{max-width:640px}#rwRk .rp{max-width:620px}#rwPf .pfc,#rwPf>div{max-width:min(860px,94vw)}#rwPetVw>div{max-width:520px!important}}'
        + '@media(min-width:1400px){#rwMk .mkc{width:min(1280px,92vw)}#rwMk .mkg{grid-template-columns:repeat(auto-fill,minmax(196px,1fr))}#rwQs .qp{max-width:720px}}';
      document.head.appendChild(st);
    })();
"""
anchor="    // ===== v2.264 กันค้าง/ลดภาระเครื่อง"
rep(anchor, mod+anchor)
s=s.replace("const APP_VERSION = '2.264.0';","const APP_VERSION = '2.265.0';")
k="      { v: '2.264.0',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.265.0', date: '2026-12-20', how: ['แถบเลื่อนเปลี่ยนจากสีขาวแบบเดิมเป็นแถบไล่สีม่วงชมพูโค้งมนทั้งแอป และหน้าต่างตลาด/ภารกิจ/ยศขยายกว้างขึ้นบนจอคอมพิวเตอร์ ตลาดแสดงสินค้าหลายคอลัมน์ตามความกว้างจอ'], pub: ['ปรับแถบเลื่อนให้สวยและขยายหน้าต่างบนเดสก์ท็อป'], items: ['ปรับแถบเลื่อนให้สวยเป็นสไตล์เดียวกัน และขยายหน้าต่างให้กว้างขึ้นบนจอคอมพิวเตอร์'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
