import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("createdAt: Number(p.createdAt || Date.now()), friends: [], friendRequestsSent: [], friendRequestsReceived: [] }; state.users.push(u); n++; }",
    "createdAt: Number(p.createdAt || Date.now()), friends: [], friendRequestsSent: [], friendRequestsReceived: [], perms: defaultPermsForRole('member') }; state.users.push(u); n++; }")
rep("""        byId.set(id, u);
        clean.push(u);
      }
      state.users = clean;""","""        byId.set(id, u);
        if (!u.perms || typeof u.perms !== 'object' || !Object.keys(u.perms).length) u.perms = defaultPermsForRole(u.role || 'member'); /* v2.270.1 */
        clean.push(u);
      }
      state.users = clean;""")
open(p,'w',encoding='utf-8').write(s)
