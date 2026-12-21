import re
from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.416.0';", "const APP_VERSION = '2.417.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.417.0', date: '2026-12-22', pub: ['จัดหน้าเมนูใหม่ให้ทางลัดสำคัญอยู่ด้านบน รวมภารกิจและของขวัญไว้ด้วยกัน และพับเมนูอื่นไว้ในเมนูรวม'], dev: ['ค้นหาข้ามกลุ่มโดยไม่เปลี่ยนสถานะสิทธิ์ของรายการ'], items: [] },""")
replace('text-indigo-200/70">เมนูทั้งหมด</div>', 'text-indigo-200/70">ทางลัด</div>')
replace('title="เมนู">\n        <i data-lucide="menu"', 'title="ทางลัด" aria-label="ทางลัด">\n        <i data-lucide="menu"')
replace('<span>เมนู</span>\n        </button>\n        <button data-tab="profile"', '<span>ทางลัด</span>\n        </button>\n        <button data-tab="profile"')

start = text.index('            <div id="menuCardGrid"')
end = text.index('            <button type="button" id="menuLogoutBtn"', start)
old = text[start:end]
remaining = old
primary = []
for name in ('dm', 'friends', 'notifications', 'ai', 'saved', 'settings'):
    pattern = rf'^[ \t]*<button type="button" data-menu-go="{name}"[^\n]*?(?:\n.*?)*?</button>'
    matches = list(re.finditer(pattern, remaining, re.M))
    assert len(matches) == 1, name
    match = matches[0]
    primary.append(match.group())
    remaining = remaining[:match.start()] + remaining[match.end():]

no_results = '            <p id="menuNoResult" class="hidden text-center text-sm text-slate-400 py-4">ไม่พบเมนูที่ค้นหา</p>\n'
assert remaining.count(no_results) == 1
remaining = remaining.replace(no_results, '')
new = """            <section id="menuHighlights" aria-labelledby="menuHighlightsTitle">
              <h3 id="menuHighlightsTitle" class="mb-2 text-sm font-semibold text-white">ทางลัดสำคัญ</h3>
              <div id="menuHighlightsGrid" class="grid grid-cols-2 sm:grid-cols-3 gap-2">
""" + '\n'.join(primary) + """
              </div>
            </section>
            <details id="menuActivities" class="rw-menu-section menu-group">
              <summary>🏅 กิจกรรมและของขวัญ</summary>
              <div id="menuActivityGrid" class="grid grid-cols-2 sm:grid-cols-3 gap-2"></div>
            </details>
            <details id="menuDirectory" class="rw-menu-section menu-group">
              <summary>☰ เมนูรวม</summary>
""" + remaining + '            </details>\n' + no_results
replace(old, new)
replace('#menuCardGrid{gap:8px!important}', """#menuCardGrid{gap:8px!important}
#tab-menu [data-menu-filtered]{display:none!important}
#menuHighlightsGrid .menu-card{display:flex;align-items:center;min-height:64px;gap:10px;padding:10px 12px;border:1px solid rgba(129,140,248,.22);border-radius:16px;background:#25263a}
#menuHighlightsGrid .menu-card:hover{background:#32344d}
#menuHighlightsGrid .menu-card.hidden{display:none}
#menuHighlightsGrid .menu-card svg{flex:none;width:22px;height:22px}
#menuHighlightsGrid .menu-card>span{min-width:0}
#tab-menu .rw-menu-section{padding:0 10px;border:1px solid rgba(148,163,184,.18);border-radius:16px;background:#242526}
#tab-menu .rw-menu-section>summary{cursor:pointer;padding:13px 2px;color:#fff;font-size:14px;font-weight:650}
#tab-menu .rw-menu-section[open]{padding-bottom:10px}
#menuDirectory>.menu-group{margin-top:8px}
#menuActivityGrid .menu-card{min-height:64px}
""")

for card in ("b.id = 'rwGfCard'", "q.id = 'rwQsCard'"):
    offset = text.index(card)
    tail = text[offset:text.index('ref.parentNode.appendChild', offset) + len('ref.parentNode.appendChild')]
    replace(tail, tail.replace('ref.parentNode.appendChild', "(document.getElementById('menuActivityGrid') || ref.parentNode).appendChild"))
offset = text.index('      function card(id, ic, t1, t2, fn, ownerOnly)')
anchor = "b.addEventListener('click', fn); ref.parentNode.appendChild(b);"
at = text.index(anchor, offset)
text = text[:at] + text[at:].replace(anchor, "b.addEventListener('click', fn); const group = id === 'rwCdCard' ? document.getElementById('menuActivityGrid') : null; (group || ref.parentNode).appendChild(b);", 1)

start = text.index("    document.getElementById('menuSearch')?.addEventListener('input'")
end = text.index("    window.addEventListener('yukocloud:role'", start)
replace(text[start:end], """    function filterShortcutMenu() {
      const query = (document.getElementById('menuSearch')?.value || '').trim().toLowerCase();
      const groups = document.querySelectorAll('#menuHighlights, #menuActivities, #menuDirectory');
      let total = 0;
      for (const group of groups) {
        let matches = 0;
        for (const card of group.querySelectorAll('.menu-card')) {
          const label = (card.dataset.menuLabel || card.textContent || '').toLowerCase();
          const allowed = !card.classList.contains('hidden') &&
            !(card.dataset.menuGo === 'notifications' && document.body.classList.contains('y-guest'));
          const match = label.includes(query);
          card.toggleAttribute('data-menu-filtered', !match);
          if (match && allowed) matches++;
        }
        total += matches;
        group.toggleAttribute('data-menu-filtered', Boolean(query) && !matches);
        for (const details of [group, ...group.querySelectorAll('details')]) {
          if (details.tagName !== 'DETAILS') continue;
          if (query) {
            if (!details.open && details.querySelector('.menu-card:not(.hidden):not([data-menu-filtered])')) {
              details.dataset.menuAutoOpened = '1';
              details.open = true;
            }
          } else if (details.dataset.menuAutoOpened) {
            details.open = false;
            delete details.dataset.menuAutoOpened;
          }
        }
      }
      document.getElementById('menuNoResult')?.classList.toggle('hidden', !query || total > 0);
    }
    document.getElementById('menuSearch')?.addEventListener('input', filterShortcutMenu);
""")
replace('      renderMenuChatList();\n    }', '      renderMenuChatList();\n      filterShortcutMenu();\n    }')

# The floating desktop menu shares the same list and skips entries hidden by account permissions.
old_source = "document.querySelectorAll('#menuCardGrid button.menu-card')).filter(function (b) { return b.id !== 'rwMwCard'; })"
assert text.count(old_source) == 1
replace(old_source, "shortcutCards()")
replace("Array.prototype.slice.call(shortcutCards()", "shortcutCards()")
old_click = "Array.prototype.slice.call(document.querySelectorAll('#menuCardGrid button.menu-card')).filter(function (x) { return x.id !== 'rwMwCard'; })"
replace(old_click, "(el.__shortcutCards || [])")
replace("const src = shortcutCards(); const f", "const src = shortcutCards(); el.__shortcutCards = src; const f")
replace("if (src) { try { src.click(); } catch (er) {} }", "if (src && shortcutCards().includes(src)) { try { src.click(); } catch (er) {} }")
replace("  function menus(qs) {", """  function shortcutCards() {
    return Array.from(document.querySelectorAll('#tab-menu .menu-card')).filter(card =>
      card.id !== 'rwMwCard' && !card.classList.contains('hidden') &&
      !(card.dataset.menuGo === 'notifications' && document.body.classList.contains('y-guest'))
    );
  }
  function menus(qs) {""")
app.write_text(text)
