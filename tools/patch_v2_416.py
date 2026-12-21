from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.415.0';", "const APP_VERSION = '2.416.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.416.0', date: '2026-12-22', pub: ['พักธีมคริสต์มาส ไฟประดับ และสโนว์แมนชั่วคราว'], dev: ['ไม่เริ่มเอฟเฟกต์เทศกาลและซ่อนตัวเลือกคริสต์มาสจากแผงลูกเล่น'], items: [] },""")
start = text.index("        ['xmas', '🎄 ธีมคริสต์มาส'")
end = text.index("        ['hfx',", start)
replace(text[start:end], '')
replace('ปัดย้อนกลับ • คริสต์มาส • หิมะ', 'ปัดย้อนกลับและเอฟเฟกต์หน้าจอ')
replace("'fcBtn', 'xmas', 'snow', 'man', 'hfx'", "'fcBtn', 'hfx'")
replace("      const X = { force: null };", """      const christmasThemeEnabled = false;
      if (!christmasThemeEnabled) return;
      const X = { force: null };""")
app.write_text(text)
