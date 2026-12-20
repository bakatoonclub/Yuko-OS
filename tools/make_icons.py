# สร้างไอคอนแอป RealWorld (วิญญาณเรืองแสง) -> icons/*.svg แล้วเรนเดอร์ PNG ด้วย tools/render_icons.js
def svg(rounded):
    bg = '<rect width="512" height="512" rx="%d" fill="url(#bg)"/>' % (112 if rounded else 0)
    clip = '<clipPath id="cp"><rect width="512" height="512" rx="%d"/></clipPath>' % (112 if rounded else 0)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
<defs>{clip}
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e1065"/><stop offset=".55" stop-color="#1e1b4b"/><stop offset="1" stop-color="#0b1026"/></linearGradient>
<radialGradient id="au" cx=".5" cy=".46" r=".5"><stop offset="0" stop-color="#f9a8d4" stop-opacity=".75"/><stop offset=".45" stop-color="#a78bfa" stop-opacity=".35"/><stop offset="1" stop-color="#7dd3fc" stop-opacity="0"/></radialGradient>
<linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#f9a8d4"/><stop offset="1" stop-color="#93c5fd"/></linearGradient>
<radialGradient id="hl" cx=".35" cy=".25" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="pl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#c4b5fd"/><stop offset=".7" stop-color="#7c3aed"/><stop offset="1" stop-color="#4c1d95" stop-opacity="0"/></radialGradient>
<linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset=".5" stop-color="#f0abfc"/><stop offset="1" stop-color="#a78bfa"/></linearGradient>
<filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
</defs>
<g clip-path="url(#cp)">{bg}
<circle cx="256" cy="236" r="230" fill="url(#au)"/>
<circle cx="256" cy="236" r="178" fill="none" stroke="url(#rg)" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round" opacity=".75"/>
<ellipse cx="256" cy="404" rx="150" ry="30" fill="url(#pl)" filter="url(#bl)" opacity=".9"/>
<ellipse cx="256" cy="400" rx="128" ry="22" fill="url(#pl)"/>
<g fill="#fff" opacity=".95"><path d="M96 130l6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/><path d="M420 96l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/><path d="M408 300l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" opacity=".8"/><circle cx="118" cy="300" r="5" fill="#7dd3fc"/><circle cx="392" cy="188" r="4" fill="#f9a8d4"/></g>
<g transform="translate(100 134) scale(2.6)">
<path d="M58 10C48 -2 60 -8 62 -16C70 -6 72 4 64 10Z" fill="url(#gh)"/>
<path d="M60 8C90 8 104 34 104 62L104 100Q95 90 86 100Q77 110 68 100Q60 92 52 100Q43 110 34 100Q25 90 16 100L16 62C16 34 30 8 60 8Z" fill="url(#gh)" stroke="#fff" stroke-opacity=".85" stroke-width="2"/>
<ellipse cx="42" cy="30" rx="18" ry="12" fill="url(#hl)"/>
<circle cx="34" cy="68" r="6.5" fill="#fb7185" opacity=".6"/><circle cx="86" cy="68" r="6.5" fill="#fb7185" opacity=".6"/>
<g fill="none" stroke="#1e1b4b" stroke-width="4" stroke-linecap="round"><path d="M37 60Q44 49 51 60"/><path d="M69 60Q76 49 83 60"/></g>
<path d="M47 69Q60 94 73 69Z" fill="#7f1d3a" stroke="#1e1b4b" stroke-width="3" stroke-linejoin="round"/><path d="M53 80Q60 74 67 80Q60 88 53 80Z" fill="#fb7185"/>
</g></g></svg>'''
open('icons/icon.svg','w').write(svg(True)); open('icons/icon-full.svg','w').write(svg(False))
