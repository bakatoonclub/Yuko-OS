import re
src=open('tools/patch_v2_229.py',encoding='utf-8').read()
css=re.search(r'css = r"""(.*?)"""\nmod', src, re.S).group(1)
p='index.html'; s=open(p,encoding='utf-8').read()
a="st.textContent = RWCSS;"
assert s.count(a)==1
s=s.replace(a,"st.textContent = "+repr(css)+";")
open(p,'w',encoding='utf-8').write(s)
