"""สร้างชุดไอคอนเส้นใน tools/glass_v1.js จาก lucide-static (ISC): python3 tools/dev/icons.py <โฟลเดอร์ package/icons>
เพิ่มอีโมจิใหม่: เติมใน MAP (อีโมจิ ชื่อไอคอน สี) สี: l ไลม์ m มินต์ b ฟ้า v ม่วง p ชมพู r แดง a ทอง n กลาง แล้วรันใหม่"""
import re,sys,json,os
D=sys.argv[1]
MAP='''✕ x n|✖ x n|× x n|❌ x r|✏️ pencil b|✍️ pen-line b|📝 square-pen b|💬 message-circle b|🗨️ message-circle b|👤 user v|🙋 user v|👥 users m|✨ sparkles v|📋 clipboard-list b|🗑️ trash-2 r|📷 camera l|📸 camera l|➕ plus m|＋ plus m|🖼️ image l|🏞️ image l|✅ circle-check m|☑️ circle-check m|← arrow-left n|→ arrow-right n|📤 share-2 b|📨 send b|➤ send b|⭐ star a|🌟 star a|🔄 refresh-cw m|↻ refresh-cw m|↺ rotate-ccw m|🔁 repeat-2 v|🚩 flag r|📜 scroll-text a|🎤 mic p|🎙️ mic p|🔊 volume-2 m|🔈 volume-1 m|🔇 volume-x r|🛍️ shopping-bag p|🛒 shopping-cart p|🏪 store p|☁️ cloud b|📞 phone m|↩️ undo-2 n|🏷️ tag v|🎵 music p|🎶 music p|✉️ mail b|📧 mail b|📩 mail b|📬 mail b|🔑 key-round a|🔐 lock a|🔒 lock a|🔓 lock-open m|📅 calendar b|🗓️ calendar b|📆 calendar b|📌 pin r|💎 gem b|⚡ zap a|🎁 gift p|🎧 headphones v|🎒 backpack a|⚔️ swords r|💡 lightbulb a|🎭 drama v|⚙️ settings n|🔧 wrench n|🛠️ wrench n|🚀 rocket v|👑 crown a|🎨 palette p|🏠 house m|🏡 house m|💾 save b|✓ check m|✔ check m|✔️ check m|📚 library a|📖 book-open a|📘 book-open b|⚖️ scale a|⏳ hourglass a|🔔 bell a|🔕 bell-off n|🔍 search n|🔎 search n|☰ menu n|🚫 ban r|⛔ ban r|📍 map-pin r|📄 file-text b|🎯 target r|⚠️ triangle-alert a|⬇️ download b|⬇ download b|📥 download b|⬆️ upload b|⬆ upload b|🤖 bot m|📊 chart-column b|📈 trending-up m|🎥 video r|📹 video r|📽️ film v|🎬 clapperboard v|🎞️ film v|🗺️ map m|📲 smartphone b|📱 smartphone b|👁️ eye b|👁 eye b|🙈 eye-off n|↗ arrow-up-right b|↗️ arrow-up-right b|↕️ move-vertical n|🕒 clock b|🕐 clock b|⏰ alarm-clock a|⏱️ timer a|⏹ square r|⏹️ square r|⏸ pause n|⏸️ pause n|▶️ play m|▶ play m|⏭ skip-forward n|⏮ skip-back n|🎲 dices v|📰 newspaper b|🐾 paw-print a|↑ arrow-up b|↓ arrow-down b|🧹 brush-cleaning m|📐 ruler a|📁 folder a|📂 folder-open a|🗂️ folder-open a|🔖 bookmark a|🧪 flask-conical m|📡 radio r|🔴 radio r|🌍 globe b|🌐 globe b|🌏 globe b|🔗 link b|📎 paperclip b|🧠 brain p|🛡️ shield-check m|👮 shield-check b|🚨 siren r|🐞 bug r|🐛 bug r|🩺 stethoscope m|🗳️ vote v|🪪 id-card b|🎟️ ticket p|🎫 ticket p|🎮 gamepad-2 v|🥊 swords r|🏆 trophy a|🏅 medal a|🥇 medal a|🎉 party-popper p|🎊 party-popper p|💌 mail-heart p|💞 heart-handshake p|🤝 handshake m|🫂 heart-handshake p|📢 megaphone a|📣 megaphone a|🌙 moon v|☀️ sun a|🆕 badge-plus m|❓ circle-help b|❔ circle-help b|ℹ️ info b|🔀 shuffle v|🎚️ sliders-horizontal m|🎛️ sliders-horizontal m|🖥️ monitor b|💻 monitor b|🔌 plug-zap a|📦 package a|💰 coins a|🪙 coins a|💳 credit-card b|💵 banknote m|👕 shirt b|👗 shirt p|🎀 shirt p|🚪 log-out r|📏 ruler a|🔤 type b|🗣️ speech v|🪄 wand-sparkles v|🧩 puzzle m|🧾 receipt-text a|🏁 flag m|🌱 sprout m|➖ minus r|⋯ ellipsis n|◎ circle-dot v|📻 radio p|🆔 id-card b|🛎️ bell a'''
CI={'mail-heart':'mail-open','brush-cleaning':'brush','house':'house','speech':'speech','vote':'vote'}
src=open('index.html').read()
LU=sorted(set(re.findall(r'data-lucide="([a-z0-9-]+)"',src))|set('hand smile thumbs-up keyboard sliders-horizontal pause play lock unlock heart star image-plus chevron-right chevron-left chevron-up maximize minimize volume-x arrow-left arrow-right check x menu bell'.split()))
ALIAS={'check-square':'square-check','home':'house','plus-square':'square-plus','unlock':'lock-open','user-circle':'circle-user','file-shield':'shield-check','message-square-plus':'message-square-plus'}
def ic(n):
    n=ALIAS.get(n,n)
    p=D+'/'+n+'.svg'
    if not os.path.exists(p): return None
    t=open(p).read(); b=re.sub(r'<!--.*?-->|<svg[^>]*>|</svg>','',t,flags=re.S)
    return re.sub(r'\s+/>','/>',re.sub(r'\s+',' ',b)).replace('> <','><').strip()
em,need={},set()
for r in MAP.split('|'):
    e,n,c=r.split(' '); n=CI.get(n,n); e=e.replace('\ufe0f','')
    if ic(n) is None: print('ไม่มี',e,n); continue
    em[e]=n+' '+c; need.add(n)
icons={n:ic(n) for n in sorted(need|set(LU)) if ic(n)}
print('lucide ขาด',[n for n in LU if not ic(n)], 'ไอคอน',len(icons),'อีโมจิ',len(em))
for f in ['tools/glass_v1.js']:
    s=open(f).read()
    s=re.sub(r'/\*ICONS\*/.*?/\*END\*/',lambda m:'/*ICONS*/ var G = '+json.dumps(icons,separators=(',',':')).replace('\\"',"'").replace('</','<\\/')+', E = '+json.dumps(em,ensure_ascii=False,separators=(',',':'))+'; /*END*/',s,flags=re.S)
    open(f,'w').write(s); print(len(s))
