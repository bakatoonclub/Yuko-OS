import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.170.0';","const APP_VERSION = '2.171.0';")
# open tab => snapshot new, mark read, clear badge
rep("      if (tabName === 'notifications' && typeof renderNotificationsTab === 'function') renderNotificationsTab();",
"""      if (tabName !== 'notifications') window.__nfNewIds = null;
      if (tabName === 'notifications' && typeof renderNotificationsTab === 'function') { try { nfMarkSeenOnOpen(); } catch (e) {} renderNotificationsTab(); }""")
rep("    function updateNotifBadge() {","""    // v2.171 กดเข้าแจ้งเตือน = อ่านแล้ว: เลขที่กระดิ่งหายทันที แต่ในรายการยังไฮไลต์ "ใหม่" จนกว่าจะออกจากหน้านี้
    function nfMarkSeenOnOpen() {
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const arr = myNotifArr();
      window.__nfNewIds = new Set(arr.filter(n => n && !n.read).map(n => n.id));
      arr.forEach(n => { if (n) n.read = true; });
      state.notifSeenReq = (cu && Array.isArray(cu.friendRequestsReceived)) ? cu.friendRequestsReceived.slice() : [];
      saveState(); updateNotifBadge();
    }
    function updateNotifBadge() {""")
rep("const pendingReq = (cu && Array.isArray(cu.friendRequestsReceived)) ? cu.friendRequestsReceived.length : 0;\n      const total = unreadApp + pendingReq;",
"const __seenReq = Array.isArray(state.notifSeenReq) ? state.notifSeenReq : [];\n      const pendingReq = (cu && Array.isArray(cu.friendRequestsReceived)) ? cu.friendRequestsReceived.filter(id => !__seenReq.includes(id)).length : 0;\n      const total = unreadApp + pendingReq;")
# grouping/new highlight
rep("if (!n.read && nowTs - ts < 6 * 3600 * 1000) groups.neu.push(n);","if ((!n.read || (window.__nfNewIds && window.__nfNewIds.has(n.id))) && nowTs - ts < 24 * 3600 * 1000) groups.neu.push(n);")
rep("      const renderNf = (n) => {\n","      const renderNf = (n) => {\n        const isNew = !n.read || Boolean(window.__nfNewIds && window.__nfNewIds.has(n.id));\n        const isTag = n.type === 'tag' || /แท็ก|กล่าวถึง|mention/i.test(String(n.title || '') + ' ' + String(n.body || ''));\n        const typeBar = isTag ? 'border-l-4 border-amber-400 bg-amber-500/20 ring-1 ring-amber-400/50' : ({ friend: 'border-l-4 border-sky-400', comment: 'border-l-4 border-emerald-400', like: 'border-l-4 border-rose-400', love: 'border-l-4 border-rose-400', system: 'border-l-4 border-violet-400', live: 'border-l-4 border-red-500', chat: 'border-l-4 border-sky-300', call: 'border-l-4 border-emerald-500' }[n.type] || 'border-l-4 border-slate-500');\n")
rep("transition ${n.read ? 'hover:bg-white/5' : 'bg-[#263951]/45 hover:bg-[#263951]/60'}","transition ${typeBar} ${isNew ? (isTag ? '' : 'bg-[#263951]/45 hover:bg-[#263951]/60') : 'hover:bg-white/5'}")
rep("${!n.read ? '<span class=\"w-2.5 h-2.5 rounded-full bg-[#0866FF]\"></span>' : ''}","${isTag ? '<span class=\"px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[9px] font-extrabold\">แท็กคุณ</span>' : (isNew ? '<span class=\"w-2.5 h-2.5 rounded-full bg-[#0866FF]\"></span>' : '')}")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.171.0', date: '2026-12-20', pub: ['กดเข้าแจ้งเตือนแล้วเลขที่กระดิ่งหายทันที (นับว่าอ่านแล้ว)', 'แจ้งเตือนแท็ก/กล่าวถึงคุณไฮไลต์สีเหลืองชัด มีป้าย แท็กคุณ และแต่ละประเภทมีแถบสีต่างกัน'], items: ['nfMarkSeenOnOpen + __nfNewIds คงไฮไลต์ใหม่จนออกจากหน้า','notifSeenReq: คำขอเพื่อนที่เห็นแล้วไม่นับในตัวเลข','แถบสีซ้ายตามประเภท'] },\n")
open(p,'w',encoding='utf-8').write(s)
