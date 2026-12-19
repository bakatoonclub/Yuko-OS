"""v2.90.7 (แก้ไขแล้ว: เงื่อนไขย้ายข้อมูลใช้ state.appNotifications) — แจ้งเตือนแยกตามบัญชี: เก็บ state.notifByUser[uid] (เดิมทุกบัญชีในเครื่องใช้รายการเดียวกัน) + ย้ายข้อมูลเก่าอัตโนมัติ — python3 tools/patch_v2_90_7.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)

# helper placed right before updateNotifBadge
rep("""    function updateNotifBadge() {""", """    // v2.90.7 แจ้งเตือนแยกต่อบัญชี: state.notifByUser[uid] — ไม่ปนข้ามบัญชีบนเครื่องเดียวกัน
    function myNotifArr() {
      if (!state.notifByUser || typeof state.notifByUser !== 'object') state.notifByUser = {};
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const key = cu ? cu.id : '_guest';
      if (!Array.isArray(state.notifByUser[key])) state.notifByUser[key] = [];
      if (Array.isArray(state.appNotifications) && state.appNotifications.length) { // ย้ายข้อมูลรวมเก่า
        const legacy = state.appNotifications; state.appNotifications = [];
        legacy.forEach(n => { if (!n) return; const k = n.toUserId || key; (state.notifByUser[k] = state.notifByUser[k] || []).push(n); });
      }
      return state.notifByUser[key];
    }
    function updateNotifBadge() {""")

rep("""      if (!Array.isArray(state.appNotifications)) state.appNotifications = [];
      const item = {""", """      const item = {""")
rep("""      state.appNotifications.unshift(item);
      if (state.appNotifications.length > 100) state.appNotifications.length = 100;""",
"""      // แจ้งเตือนที่ส่งถึงคนอื่น → เก็บในกล่องของคนนั้น ไม่เข้ากล่องเครื่องนี้ (กันแจ้งเตือนหลุดข้ามบัญชี)
      const __me = (state.users || []).find(x => x.id === state.currentUserId);
      const __isMe = !item.toUserId || (__me && item.toUserId === __me.id);
      let __box;
      if (__isMe) __box = myNotifArr();
      else { if (!state.notifByUser) state.notifByUser = {}; __box = state.notifByUser[item.toUserId] = state.notifByUser[item.toUserId] || []; }
      __box.unshift(item);
      if (__box.length > 100) __box.length = 100;""")
rep("""      const __forMe = !item.toUserId || item.toUserId === state.currentUserId; // v2.90.3""",
    """      const __forMe = __isMe; // v2.90.3""")

# reads/writes -> current account's box (the remaining occurrences)
s = s.replace("(state.appNotifications || [])", "myNotifArr()")
s = s.replace("Array.isArray(state.appNotifications) ? state.appNotifications : []", "myNotifArr()")
s = s.replace("state.appNotifications.find(", "myNotifArr().find(")
s = s.replace("state.appNotifications.length", "myNotifArr().length")
s = s.replace("state.appNotifications.push(", "myNotifArr().push(")
s = s.replace("state.appNotifications.splice(", "myNotifArr().splice(")
s = s.replace("state.appNotifications.findIndex(", "myNotifArr().findIndex(")
rep("""          const arr = myNotifArr();""", """          const arr = myNotifArr();""", cnt=1) if "const arr = myNotifArr();" in s else None

rep("""    const APP_VERSION = '2.90.6';""", """    const APP_VERSION = '2.90.7';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.7', date: '2026-12-20', items: ['แก้การแจ้งเตือนสลับบัญชีบนเครื่องเดียวกัน: แจ้งเตือนแยกเก็บตามบัญชีแล้ว (เดิมรวมกันทั้งเครื่อง) และคนที่ถูกเพิ่มเพื่อนจะเห็นในบัญชีของเขาเท่านั้น ข้อมูลเก่าถูกย้ายให้อัตโนมัติ'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.7')
