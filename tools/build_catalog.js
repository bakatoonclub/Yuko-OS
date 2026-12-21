// สร้างแคตตาล็อกตลาดน้อง (JSON) จาก tools/worker/catalog_src.js แล้วฝังลง tools/worker/delete-video.js (ระหว่างมาร์กเกอร์ CAT_BEGIN/CAT_END)
// รัน: node tools/build_catalog.js   (ทุกครั้งที่แก้สินค้า/ราคา/เรื่องเล่า แล้วค่อย merge ให้ Worker deploy)
const fs = require('fs'), crypto = require('crypto');
const src = fs.readFileSync(__dirname + '/worker/catalog_src.js', 'utf8');
const r = new Function(src + '\nreturn {MK,SPR,SPC,PRAR};')();
const body = JSON.stringify(r); const v = crypto.createHash('sha1').update(body).digest('hex').slice(0, 12);
const out = '/*CAT_BEGIN*/const CATALOG = ' + JSON.stringify(Object.assign({ v }, r)) + ';/*CAT_END*/';
const wp = __dirname + '/worker/delete-video.js'; let w = fs.readFileSync(wp, 'utf8');
const a = w.indexOf('/*CAT_BEGIN*/'), b = w.indexOf('/*CAT_END*/');
if (a < 0 || b < 0) throw new Error('ไม่พบมาร์กเกอร์ CAT_BEGIN/CAT_END ใน worker');
w = w.slice(0, a) + out + w.slice(b + '/*CAT_END*/'.length); fs.writeFileSync(wp, w);
console.log('catalog v=' + v, Object.keys(r.MK).map(k => k + ':' + r.MK[k].length).join(' '), (out.length / 1024).toFixed(1) + 'KB');
