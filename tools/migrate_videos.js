#!/usr/bin/env node
// สคริปต์ย้ายวิดีโอ (ดู docs/MIGRATION.md)  ใช้: node tools/migrate_videos.js manifest|download|apply
// ต้องมี: npm i firebase-admin   และ  GOOGLE_APPLICATION_CREDENTIALS=<service-account.json>  (ห้าม commit ไฟล์นั้น)
const fs = require('fs'), path = require('path');
const OUT = path.join(process.cwd(), 'migration');
const RX = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[^/]+\/(.+?)\.mp4$/;
const admin = () => { const a = require('firebase-admin'); if (!a.apps.length) a.initializeApp({ projectId: 'yuko-os-601b1' }); return a.firestore(); };
async function manifest() {
  const db = admin(); const snap = await db.collection('posts').where('vurl', '!=', '').get(); const rows = [];
  snap.forEach(d => { const m = RX.exec(d.get('vurl') || ''); if (m) rows.push({ docId: d.id, authorUid: d.get('authorUid'), publicId: m[1], url: d.get('vurl') }); });
  fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(rows, null, 2));
  console.log('วิดีโอทั้งหมด:', rows.length, '→ migration/manifest.json');
}
async function download() {
  const rows = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8')); let ok = 0, skip = 0;
  for (const r of rows) {
    const f = path.join(OUT, 'files', r.publicId.replace(/\//g, '__') + '.mp4'); fs.mkdirSync(path.dirname(f), { recursive: true });
    if (fs.existsSync(f)) { skip++; continue; }
    const res = await fetch(`https://res.cloudinary.com/v2kacv7m/video/upload/${r.publicId}.mp4`); if (!res.ok) { console.error('ล้มเหลว', r.publicId, res.status); continue; }
    fs.writeFileSync(f, Buffer.from(await res.arrayBuffer())); ok++;
  }
  console.log('ดาวน์โหลด', ok, 'ข้าม', skip);
}
async function apply() {
  const map = JSON.parse(fs.readFileSync(path.join(OUT, 'map.json'), 'utf8')); // { publicId: newUrl }
  const rows = JSON.parse(fs.readFileSync(path.join(OUT, 'manifest.json'), 'utf8')); const db = admin(); let n = 0;
  for (const r of rows) { const nu = map[r.publicId]; if (!nu) continue; await db.collection('posts').doc(r.docId).update({ vurl: nu }); n++; }
  console.log('อัปเดต vurl', n, 'โพสต์');
}
({ manifest, download, apply })[process.argv[2]] ? ({ manifest, download, apply })[process.argv[2]]().catch(e => { console.error(e); process.exit(1); }) : console.log('ใช้: manifest | download | apply');
