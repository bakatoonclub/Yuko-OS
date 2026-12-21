p='index.html';s=open(p,encoding='utf8').read()
a="#mpPostsList article[data-pid] > p { font-size: .95rem;"
assert s.count(a)==1
css="#mpPostsList article[data-pid] [data-toggle-follow],#mpPostsList article[data-pid] [data-friend-act],#mpPostsList article[data-pid] [data-open-dm],#mpPostsList article[data-pid] .bg-violet-500\\/15{display:none!important}\n    #mpPostsList>div:first-child{letter-spacing:.04em!important}\n    #mpPostsList article[data-pid] .text-slate-500{letter-spacing:0!important}\n    "
s=s.replace(a,css+a);open(p,'w',encoding='utf8').write(s)
