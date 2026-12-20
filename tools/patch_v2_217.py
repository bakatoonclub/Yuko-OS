p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // v2.217 รูปแบบวันที่ทั้งแอป = 2026-12-20 (ค.ศ. ปี-เดือน-วัน) และเวลา 24 ชม. เช่น 2026-12-20 15:25
    (function () {
      const L0 = Date.prototype.toLocaleString, D0 = Date.prototype.toLocaleDateString;
      const isTh = (l) => typeof l === 'string' && /^th/i.test(l);
      function iso(d, o, withDate, withTime, withSec) {
        if (isNaN(d.getTime())) return 'Invalid Date';
        const f = new Intl.DateTimeFormat('en-GB', { timeZone: (o && o.timeZone) || undefined, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
        const m = {}; f.formatToParts(d).forEach(x => { m[x.type] = x.value; });
        const dt = m.year + '-' + m.month + '-' + m.day, tm = m.hour + ':' + m.minute + (withSec ? ':' + m.second : '');
        return withDate && withTime ? dt + ' ' + tm : (withDate ? dt : tm);
      }
      Date.prototype.toLocaleDateString = function (loc, o) { return isTh(loc) ? iso(this, o, true, false, false) : D0.apply(this, arguments); };
      Date.prototype.toLocaleString = function (loc, o) {
        if (!isTh(loc)) return L0.apply(this, arguments);
        o = o || {}; const hasDateF = !!(o.dateStyle || o.year || o.month || o.day || o.weekday); const hasTimeF = !!(o.timeStyle || o.hour || o.minute || o.second);
        const wd = (hasDateF || !hasTimeF), wt = (hasTimeF || !hasDateF || !!o.timeStyle);
        return iso(this, o, wd, wt && !(o.dateStyle && !o.timeStyle), !Object.keys(o).length || !!o.second || o.timeStyle === 'medium');
      };
    })();
"""
k="    const APP_VERSION = '2.216.0';"
assert s.count(k)==1; s=s.replace(k,mod+"    const APP_VERSION = '2.217.0';")
rep("      { v: '2.216.0',","      { v: '2.217.0', date: '2026-12-20', how: ['วันที่ทั้งแอปเปลี่ยนเป็นรูปแบบ 2026-12-20 (ค.ศ.) เวลา 24 ชม. เช่น 2026-12-20 15:25'], pub: ['ปรับรูปแบบวันที่เป็น ปี-เดือน-วัน'], items: ['Date.prototype.toLocaleString/DateString override (th-TH)'] },\n      { v: '2.216.0',")
open(p,'w',encoding='utf-8').write(s)
