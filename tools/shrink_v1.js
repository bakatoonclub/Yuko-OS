/* v2.548 บีบไฟล์เสียงในเครื่องก่อนส่ง (เฉพาะแชตและคอมเมนต์) + วิดีโอเล็กผ่าน preset yuko_chat ถ้าเจ้าของสร้างไว้
   บีบไม่ได้/ไม่เล็กลงจริง = ส่งไฟล์เดิม ไม่มีทางส่งไม่ออกเพราะการบีบ */
(function () {
  if (window.rwShrink) return;
  var FREQ = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000];
  function adts(len, sr, ch) { var f = FREQ.indexOf(sr), n = len + 7; return new Uint8Array([0xFF, 0xF1, (1 << 6) | (f << 2) | (ch >> 2), ((ch & 3) << 6) | (n >> 11), (n >> 3) & 0xFF, ((n & 7) << 5) | 0x1F, 0xFC]); }
  /* Ogg Opus */
  var CRC = (function () { var t = []; for (var i = 0; i < 256; i++) { var r = i << 24; for (var j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; t[i] = r >>> 0; } return t; })();
  function page(data, seq, gran, flag) { var segs = [], n = data.length; for (; n >= 255; n -= 255) segs.push(255); segs.push(n); var b = new Uint8Array(27 + segs.length + data.length), v = new DataView(b.buffer); b.set([79, 103, 103, 83, 0, flag]); v.setUint32(6, gran >>> 0, true); v.setUint32(10, Math.floor(gran / 4294967296), true); v.setUint32(14, 0x5257, true); v.setUint32(18, seq, true); b[26] = segs.length; b.set(segs, 27); b.set(data, 27 + segs.length); var c = 0; for (var i = 0; i < b.length; i++) c = ((c << 8) ^ CRC[((c >>> 24) & 255) ^ b[i]]) >>> 0; v.setUint32(22, c, true); return b; }
  var txt = function (s) { return Array.from(s).map(function (c) { return c.charCodeAt(0); }); };
  async function encode(blob) {
    if (!window.AudioEncoder || !window.OfflineAudioContext || !window.AudioData) return null;
    var A = window.rwAudio && window.rwAudio(), src = await A.decodeAudioData(await blob.arrayBuffer()), long = src.duration; if (!long || long > 900) return null;
    var voice = long < 90 && src.numberOfChannels === 1, ch = voice ? 1 : Math.min(2, src.numberOfChannels), rate = voice ? 80000 : ch === 2 ? 160000 : 96000, cfg = null, aac = false;
    for (var c of [{ codec: 'opus', sampleRate: 48000 }, { codec: 'mp4a.40.2', sampleRate: 44100 }]) { c.numberOfChannels = ch; c.bitrate = rate; try { if ((await window.AudioEncoder.isConfigSupported(c)).supported) { cfg = c; aac = c.codec !== 'opus'; break; } } catch (e) {} } if (!cfg) return null;
    var sr = cfg.sampleRate, oc = new window.OfflineAudioContext(ch, Math.ceil(long * sr), sr), n = oc.createBufferSource(); n.buffer = src; n.connect(oc.destination); n.start(); var pcm = await oc.startRendering(), out = [], bad = null, seq = 2, gran = 0;
    if (!aac) { out.push(page(new Uint8Array(txt('OpusHead').concat([1, ch, 0x38, 1, 0x80, 0xBB, 0, 0, 0, 0, 0])), 0, 0, 2), page(new Uint8Array(txt('OpusTags').concat([2, 0, 0, 0, 82, 87, 0, 0, 0, 0])), 1, 0, 0)); }
    var enc = new window.AudioEncoder({ output: function (k) { var d = new Uint8Array(k.byteLength); k.copyTo(d); if (aac) out.push(adts(d.length, sr, ch), d); else { gran += Math.round((k.duration || 20000) * .048); out.push(page(d, seq++, gran, 0)); } }, error: function (e) { bad = e; } }); enc.configure(cfg);
    for (var at = 0, step = sr; at < pcm.length; at += step) { var len = Math.min(step, pcm.length - at), buf = new Float32Array(len * ch); for (var q = 0; q < ch; q++) buf.set(pcm.getChannelData(q).subarray(at, at + len), q * len); var ad = new window.AudioData({ format: 'f32-planar', sampleRate: sr, numberOfFrames: len, numberOfChannels: ch, timestamp: Math.round(at / sr * 1e6), data: buf }); enc.encode(ad); ad.close(); if (enc.encodeQueueSize > 8) await new Promise(function (z) { setTimeout(z, 8); }); if (bad) return null; }
    await enc.flush(); enc.close(); if (bad) return null; return new Blob(out, { type: aac ? 'audio/aac' : 'audio/ogg' });
  }
  window.rwShrink = async function (blob, kind) {
    if (kind !== 'audio' || !blob || blob.__rec || blob.size < 1500000) return blob; /* v2.576 เสียงอัดสดและไฟล์ไม่เกิน 1.5MB ส่งตามจริง ไม่บีบซ้ำ */
    try { var r = await Promise.race([encode(blob), new Promise(function (z) { setTimeout(function () { z(null); }, 25000); })]); return r && r.size > 500 && r.size < blob.size * .9 ? r : blob; } catch (e) { return blob; }
  };
  /* วิดีโอ: ถ้ามี preset "yuko_chat" (Unsigned + Incoming transformation) Cloudinary จะเก็บเฉพาะไฟล์ที่บีบแล้ว */
  window.rwSmallVideo = function (blob, folder, onp) {
    try { if (Number(localStorage.getItem('rw_nochat_ps') || 0) > Date.now()) return Promise.resolve(''); } catch (e) {} if (!blob || blob.size > 40 * 1048576) return Promise.resolve('');
    return new Promise(function (ok) { var fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', 'yuko_chat'); fd.append('folder', folder); var x = new XMLHttpRequest(); x.open('POST', 'https://api.cloudinary.com/v1_1/' + CLD_CLOUD + '/video/upload'); x.upload.onprogress = function (e) { if (e.lengthComputable && onp) onp(Math.round(e.loaded / e.total * 100)); }; x.onload = function () { try { var j = JSON.parse(x.responseText); if (j.public_id) return ok(j.public_id); if (/preset/i.test((j.error && j.error.message) || '')) localStorage.setItem('rw_nochat_ps', String(Date.now() + 864e5)); } catch (e) {} ok(''); }; x.onerror = function () { ok(''); }; x.send(fd); });
  };
})();
