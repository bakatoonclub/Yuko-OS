#!/usr/bin/env python3
"""Yuko OS quick lint — python3 tools/lint.py index.html
Checks: MISSING_IDS, DUPLICATE_IDS, BAD_TABS, UNDEFINED_CALLS, then node --check on every inline <script>.
Exit code 1 if DUPLICATE_IDS / BAD_TABS / UNDEFINED_CALLS / syntax errors are found (MISSING_IDS is informational:
many are optional `?.` fallbacks — compare against KNOWN_MISSING_IDS below)."""
import re, sys, subprocess, tempfile, os, collections

KNOWN_MISSING_IDS = {  # อ้างแบบ optional แล้วไม่พัง (บันทึกไว้ใน docs/STATUS.md)
    'bgNotifToggle', 'btnAccSecLogout', 'btnProfileGoAdmin', 'btnProfileLogout',
    'btnRegisterPasskey', 'secPasskeyStatus', 'sidebarDriveBtn',
}
JS_GLOBALS = set('''if for while switch catch function return typeof new await async super import void addEventListener removeEventListener dispatchEvent
 RTCPeerConnection setTimeout setInterval clearTimeout clearInterval requestAnimationFrame cancelAnimationFrame fetch alert confirm prompt
 parseInt parseFloat isNaN isFinite encodeURIComponent decodeURIComponent encodeURI decodeURI escape unescape atob btoa
 Number String Boolean Array Object Date Math JSON Promise Set Map WeakMap Symbol Error TypeError RegExp URL URLSearchParams
 Blob File FileReader Image Audio Notification structuredClone queueMicrotask getComputedStyle matchMedia
 BigInt Uint8Array ArrayBuffer TextEncoder TextDecoder DataView Intl Proxy Reflect eval require define
 FormData Headers Request Response AbortController MediaRecorder MediaStream DataTransfer Event CustomEvent
 IntersectionObserver ResizeObserver MutationObserver BroadcastChannel Worker WebSocket XMLHttpRequest
 PublicKeyCredential BarcodeDetector OffscreenCanvas createImageBitmap open close print scrollTo
 SpeechSynthesisUtterance SpeechRecognition webkitSpeechRecognition AudioContext webkitAudioContext OscillatorNode
 jsQR lucide google gapi html2canvas Uint16Array Float32Array Int32Array Uint32Array Int8Array Int16Array Float64Array
 catch_ isSecureContext postMessage getSelection'''.split())

def strip_strings(src):
    """Remove string/comment text (keep ${...} code inside template literals) so prose is not read as calls."""
    out, i, n, stack = [], 0, len(src), []  # stack of template depth counters
    while i < n:
        c = src[i]
        if stack and stack[-1] == 0 and c == '}':  # end of ${ } → back inside template text
            stack.pop(); i += 1; c = '`'; mode_tpl = True
            # continue scanning template text
            while i < n:
                if src[i] == '\\': i += 2; continue
                if src[i] == '`': i += 1; break
                if src[i] == '$' and i + 1 < n and src[i+1] == '{': stack.append(0); i += 2; break
                i += 1
            out.append(' '); continue
        if c == '{' and stack: stack[-1] += 1
        elif c == '}' and stack: stack[-1] -= 1
        if c in '\'"':
            q = c; i += 1
            while i < n and src[i] != q and src[i] != '\n':
                i += 2 if src[i] == '\\' else 1
            i += 1; out.append('""'); continue
        if c == '`':
            i += 1
            while i < n:
                if src[i] == '\\': i += 2; continue
                if src[i] == '`': i += 1; break
                if src[i] == '$' and i + 1 < n and src[i+1] == '{': stack.append(0); i += 2; break
                i += 1
            out.append(' '); continue
        if c == '/' and i + 1 < n and src[i+1] == '/':
            while i < n and src[i] != '\n': i += 1
            continue
        if c == '/' and i + 1 < n and src[i+1] == '*':
            j = src.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        out.append(c); i += 1
    return ''.join(out)

def main(path):
    html = open(path, encoding='utf-8').read()
    scripts = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', html, re.S)
    js = '\n'.join(scripts)
    markup = re.sub(r'<script.*?</script>', '', html, flags=re.S)
    static_ids = re.findall(r'\bid="([^"$`{}]+)"', markup)
    dyn_ids = set(re.findall(r'\bid="([^"$`{}]+)"', js)) | set(re.findall(r"\.id\s*=\s*'([^']+)'", js))
    all_ids = set(static_ids) | dyn_ids
    dup = {k: v for k, v in collections.Counter(static_ids).items() if v > 1}
    refs = set(re.findall(r"getElementById\('([^'$`{}]+)'\)", js)) | set(re.findall(r"querySelector\('#([A-Za-z][\w-]*)'\)", js))
    missing = sorted(r for r in refs if r not in all_ids)
    tabs = set(re.findall(r'id="tab-([\w-]+)"', html))
    bad_tabs = sorted({t for t in re.findall(r"switchTab\('([\w-]+)'\)", js) if tabs and t not in tabs})
    defined = set(re.findall(r'function\s*\*?\s*([A-Za-z_$][\w$]*)\s*\(', js))
    defined |= set(re.findall(r'(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=', js))
    defined |= set(re.findall(r'(?:window\.)([A-Za-z_$][\w$]*)\s*=', js))
    defined |= set(re.findall(r',\s*([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?function\b', js)) # var a = 1, b = function () {}
    defined |= set(re.findall(r'(?:const|let|var)\s*\{([^}]*)\}', js) and
                   [n.strip().split(':')[-1].strip() for grp in re.findall(r'(?:const|let|var)\s*\{([^}]*)\}', js) for n in grp.split(',')])
    params = set()
    for grp in re.findall(r'\(([^()]*)\)\s*(?:=>|\{)', js):
        for n in re.split(r'[,\s=]+', grp):
            if re.fullmatch(r'[A-Za-z_$][\w$]*', n or ''): params.add(n)
    code = strip_strings(js)
    calls = collections.Counter(re.findall(r'(?<![\w$.])([A-Za-z_$][\w$]*)\s*\(', code))
    undefined = sorted(n for n in calls if n not in defined and n not in params and n not in JS_GLOBALS
                       and not re.search(r"typeof\s+" + re.escape(n) + r"\s*[=!]==\s*'function'", js))
    print('DUPLICATE_IDS:', dup or '{}')
    print('BAD_TABS:', bad_tabs or '[]')
    print('MISSING_IDS (new):', [m for m in missing if m not in KNOWN_MISSING_IDS] or '[]')
    print('MISSING_IDS (known):', [m for m in missing if m in KNOWN_MISSING_IDS])
    print('UNDEFINED_CALLS:', undefined or '[]')
    syntax_ok = True
    for i, sc in enumerate(scripts):
        if not sc.strip(): continue
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
            t.write(sc); tn = t.name
        r = subprocess.run(['node', '--check', tn], capture_output=True, text=True)
        os.unlink(tn)
        if r.returncode:
            syntax_ok = False
            print(f'SYNTAX_ERROR script#{i}:', r.stderr.strip()[:400])
    # v2.574 version.json ต้องตรงกับ APP_VERSION เสมอ (แอปใช้เช็กอัปเดต) → เขียนให้อัตโนมัติ อย่าลืม commit ไฟล์นี้
    vm = re.search(r"const APP_VERSION = '([0-9.]+)'", html)
    if vm and os.path.basename(sys.argv[1] if len(sys.argv) > 1 else 'index.html') == 'index.html':
        vf = os.path.join(os.path.dirname(os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else 'index.html')), 'version.json'); want = '{"v":"%s"}\n' % vm.group(1)
        if not os.path.exists(vf) or open(vf).read() != want: open(vf, 'w').write(want); print('VERSION_JSON: updated', vm.group(1))
    # เวลาใน changelog ต้องเป็นเวลาจริง ห้ามล้ำอนาคต (ใช้ `TZ=Asia/Bangkok date` ก่อนกรอก)
    at = re.search(r"at: '(20\d\d-\d\d-\d\dT\d\d:\d\d:\d\d\+07:00)'", html)
    if at and __import__('datetime').datetime.fromisoformat(at.group(1)).timestamp() > __import__('time').time() + 300:
        print('CHANGELOG_TIME: FAIL (อยู่ในอนาคต)', at.group(1)); syntax_ok = False
    print('NODE_CHECK:', 'OK' if syntax_ok else 'FAIL')
    bad = dup or bad_tabs or undefined or not syntax_ok or [m for m in missing if m not in KNOWN_MISSING_IDS]
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'index.html')
