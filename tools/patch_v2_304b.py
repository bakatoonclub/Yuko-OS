p='index.html';s=open(p,encoding='utf8').read()
a="st.id = 'rwPetCss'; st.textContent = CSS + '.rwpv{position:relative!important;"
assert s.count(a)==1
s=s.replace(a,"st.id = 'rwPetCss'; const __ex = (CSS.match(/#rwPet \\.e,#rwPet \\.m,#rwPet \\.bl\\{display:none\\}#rwPet\\[data-m=joy\\][^{]*\\{display:inline\\}/) || [''])[0].split('#rwPet').join('.rwpv'); /* v2.304 สีหน้าให้น้องทุกตัว (เยี่ยมบ้าน/ตลาด/โปรไฟล์) ไม่ซ้อนทุกอารมณ์ */ st.textContent = CSS + __ex + '.rwpv{position:relative!important;")
open(p,'w',encoding='utf8').write(s)
