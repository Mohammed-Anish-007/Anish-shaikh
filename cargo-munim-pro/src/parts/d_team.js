
/* ================= TEAM WORK (Jira-style) ================= */
/* --- password hash (pure JS SHA-256, works on file:// too) --- */
function sha256(str){
  const ascii = unescape(encodeURIComponent(str)), rr = (v, a) => (v >>> a) | (v << (32 - a)), maxWord = 2 ** 32;
  let result = '', words = [], hash = [], k = [], pc = 0; const comp = {}, bitLen = ascii.length * 8;
  for (let c = 2; pc < 64; c++){ if (!comp[c]){ for (let i = 0; i < 313; i += c) comp[i] = c; hash[pc] = (c ** .5 * maxWord) | 0; k[pc++] = (c ** (1 / 3) * maxWord) | 0; } }
  let msg = ascii + '\x80'; while (msg.length % 64 - 56) msg += '\x00';
  for (let i = 0; i < msg.length; i++) words[i >> 2] |= msg.charCodeAt(i) << ((3 - i) % 4) * 8;
  words[words.length] = (bitLen / maxWord) | 0; words[words.length] = bitLen;
  for (let j = 0; j < words.length;){
    const w = words.slice(j, j += 16), old = hash; hash = hash.slice(0, 8);
    for (let i = 0; i < 64; i++){
      const w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
      const t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] + (w[i] = i < 16 ? (w[i] | 0) : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
      const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
  }
  for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--){ const b = (hash[i] >> (j * 8)) & 255; result += (b < 16 ? '0' : '') + b.toString(16); }
  return result;
}
const hashPw = (email, pw) => sha256('cargo-munim:' + String(email).trim().toLowerCase() + ':' + pw);

/* --- reference data --- */
const TST = [['todo','करना है','To Do','gray'], ['progress','चल रहा है','In Progress','info'], ['review','जाँच में','In Review','violet'], ['done','हो गया','Done','good']];
const tstNm = k => { const r = TST.find(x => x[0] === k); return r ? (hi() ? r[1] : r[2]) : k; };
const tstCls = k => (TST.find(x => x[0] === k) || [])[3] || 'gray';
const PRI = [['highest','सबसे ज़रूरी','Highest'], ['high','ज़रूरी','High'], ['medium','सामान्य','Medium'], ['low','कम','Low'], ['lowest','बहुत कम','Lowest']];
const priNm = k => { const r = PRI.find(x => x[0] === k); return r ? (hi() ? r[1] : r[2]) : k; };
const PRI_SVG = {highest:'<path d="m6 11 6-6 6 6M6 18l6-6 6 6"/>', high:'<path d="m6 15 6-6 6 6"/>', medium:'<path d="M5 9h14M5 15h14"/>', low:'<path d="m6 9 6 6 6-6"/>', lowest:'<path d="m6 6 6 6 6-6M6 13l6 6 6-6"/>'};
const priIc = k => `<span class="pri pri-${k}" title="${esc(priNm(k))}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PRI_SVG[k] || PRI_SVG.medium}</svg></span>`;
const TTY = [['task','काम','Task'], ['bug','गड़बड़ी','Problem'], ['story','नया काम','Story'], ['followup','फ़ॉलो-अप','Follow-up']];
const ttyNm = k => { const r = TTY.find(x => x[0] === k); return r ? (hi() ? r[1] : r[2]) : k; };
const TTY_SVG = {task:'<path d="m6 12 4 4 8-8"/>', bug:'<circle cx="12" cy="12" r="4.5" fill="currentColor"/>', story:'<path d="M7 4h10v16l-5-4-5 4z" fill="currentColor"/>', followup:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="7"/>'};
const ttyIc = k => `<span class="tty tty-${k}" title="${esc(ttyNm(k))}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TTY_SVG[k] || TTY_SVG.task}</svg></span>`;
const TROLE = {admin:['एडमिन','Admin'], manager:['मैनेजर','Manager'], member:['सदस्य','Member']};
const troleNm = r => TROLE[r] ? (hi() ? TROLE[r][0] : TROLE[r][1]) : r;
const ERP_ACC = {owner:['पूरा (पैसा भी)','Full access'], munim:['हिसाब-किताब','Accounts'], worker:['सिर्फ़ गोदाम / शिपमेंट','Godown & shipments only']};
const erpNm = r => ERP_ACC[r] ? (hi() ? ERP_ACC[r][0] : ERP_ACC[r][1]) : r;
const DEPTS = [['ops','ऑपरेशन','Operations'], ['docs','डॉक्यूमेंटेशन','Documentation'], ['accounts','अकाउंट्स','Accounts'], ['godown','गोदाम','Godown'], ['sales','सेल्स','Sales'], ['mgmt','मैनेजमेंट','Management']];
const deptNm = k => { const r = DEPTS.find(x => x[0] === k); return r ? (hi() ? r[1] : r[2]) : (k || ''); };
const FIELD_NM = f => ({status: T('स्थिति','Status'), assignee: T('किसको दिया','Assignee'), priority: T('ज़रूरत','Priority'), type: T('प्रकार','Type'), due: T('आख़िरी तारीख','Due date'), sprint: T('स्प्रिंट','Sprint'), title: T('नाम','Summary'), desc: T('विवरण','Description'), points: T('पॉइंट','Story points'), labels: T('लेबल','Labels'), flag: T('रुकावट','Flag'), link: T('जुड़ा रिकॉर्ड','Linked record'), created: T('बनाया','Created')}[f] || f);

/* --- people --- */
let CU = null;
const member = id => S.members.find(m => m.id === id);
const task = id => S.tasks.find(t => t.id === id);
const sprint = id => S.sprints.find(s => s.id === id);
const activeMembers = () => S.members.filter(m => m.status === 'active');
const realMembers = () => S.members.filter(m => !m.demo && m.status !== 'removed');
const hue = s => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const avatar = (m, size = 28, ring) => m ? `<span class="av ${ring ? 'ring' : ''}" style="--h:${m.color ?? hue(m.id)};width:${size}px;height:${size}px;font-size:${Math.round(size * .38)}px" title="${esc(m.name)}">${esc(initials(m.name))}</span>` : `<span class="av none" style="width:${size}px;height:${size}px" title="${esc(T('किसी को नहीं','Unassigned'))}">${I('users', Math.round(size * .5))}</span>`;
const isAdmin = () => CU?.role === 'admin';
const isMgr = () => CU?.role === 'admin' || CU?.role === 'manager';
const canEditTask = t => !!CU && (isMgr() || t.assignee === CU.id || t.reporter === CU.id);
const activeSprint = () => S.sprints.find(s => s.state === 'active');
const tKey = t => t.key || t.id;
const taskOverdue = t => t.status !== 'done' && t.due && t.due < today();
const commentsOf = id => S.comments.filter(c => c.task === id).sort((a, b) => a.at.localeCompare(b.at));

function currentMember(){
  if (mode === 'cloud'){ if (!me?.id) return {id: 'guest', name: me?.name || 'You', role: 'admin', erp: 'owner', status: 'active', guest: true}; return S.members.find(m => m.id === me.id) || null; }
  return P.mid ? S.members.find(m => m.id === P.mid) || null : null;
}
const needAuth = () => !loading && (!CU || CU.status !== 'active');

/* --- task writes (with history) --- */
function nextKey(){ const pre = S.settings.tkey || 'CM', re = new RegExp('^' + pre + '-(\\d+)$'); let mx = 0; for (const t of S.tasks){ const m = re.exec(t.key || ''); if (m) mx = Math.max(mx, +m[1]); } return `${pre}-${mx + 1}`; }
const fieldTxt = (f, v) => f === 'status' ? tstNm(v) : f === 'assignee' ? (member(v)?.name || T('किसी को नहीं','Unassigned')) : f === 'priority' ? priNm(v) : f === 'type' ? ttyNm(v) : f === 'sprint' ? (sprint(v)?.name || T('बैकलॉग','Backlog')) : f === 'due' ? (v ? fmtDate(v) : '—') : f === 'flag' ? (v ? T('रुका हुआ','Flagged') : T('हटाया','Cleared')) : f === 'labels' ? (v || []).join(', ') : f === 'link' ? (v ? linkTxt(v) : '—') : String(v ?? '—').slice(0, 80);
function updateTask(t, patch){
  const n = {...t, ...patch, updatedAt: nowISO()};
  if (patch.status === 'done' && t.status !== 'done') n.doneAt = nowISO();
  if (patch.status && patch.status !== 'done') n.doneAt = null;
  put('tasks', n);
  for (const f of Object.keys(patch)) if (JSON.stringify(t[f] ?? null) !== JSON.stringify(patch[f] ?? null) && !['checklist','watchers','order'].includes(f))
    put('tlog', {id: uid(), task: t.id, at: nowISO(), by: CU?.id, field: f, from: t[f] ?? null, to: patch[f] ?? null});
  return n;
}
function createTask(d){
  const t = {id: uid(), key: nextKey(), title: d.title, desc: d.desc || '', type: d.type || 'task', status: d.status || 'todo', priority: d.priority || 'medium', assignee: d.assignee || null, reporter: CU?.id || null,
    due: d.due || null, sprint: d.sprint || null, points: +d.points || 0, labels: d.labels || [], link: d.link || null, flag: false, checklist: [], watchers: [CU?.id].filter(Boolean), createdAt: nowISO(), updatedAt: nowISO(), order: Date.now()};
  put('tasks', t); put('tlog', {id: uid(), task: t.id, at: nowISO(), by: CU?.id, field: 'created', from: null, to: t.key});
  logIt('🗂️', `${T('नया काम','New issue')} ${t.key}: ${t.title}`);
  return t;
}

/* --- linked ERP records --- */
function linkTxt(l){
  if (!l) return '';
  if (l.k === 'ship'){ const s = ship(l.id); return s ? `${flag(s.country)} ${s.ref}` : T('शिपमेंट','Shipment'); }
  if (l.k === 'txn'){ const x = S.txns.find(t => t.id === l.id); return x ? (x.inv || TYPE_NM(x.type)) : T('बिल','Bill'); }
  if (l.k === 'party'){ const p = party(l.id); return p ? p.name : T('पार्टी','Party'); }
  if (l.k === 'item'){ const i = item(l.id); return i ? `${i.icon} ${i.name}` : T('माल','Item'); }
  return '';
}
const linkAct = l => l ? ({ship: 'open-ship', txn: 'open-inv', party: 'open-party', item: 'open-item'}[l.k]) : '';
const linkChip = l => l ? `<button class="lchip" data-act="${linkAct(l)}" data-id="${l.id}">${I(l.k === 'ship' ? 'ship' : l.k === 'txn' ? 'file' : l.k === 'party' ? 'users' : 'box', 12)}${esc(linkTxt(l))}</button>` : '';
function linkedTasks(k, id){
  const list = S.tasks.filter(t => t.link && t.link.k === k && t.link.id === id);
  return `<section class="panel"><div class="row"><h3>${T('इससे जुड़े काम','Linked work items')}</h3><span class="count">${list.length}</span><span class="sp"></span><button class="btn sm" data-act="t-new" data-lk="${k}" data-lid="${id}">${I('plus', 14)} ${T('काम बनाओ','Create task')}</button></div>
  ${list.length ? `<div class="list">${list.map(issueRow).join('')}</div>` : `<div class="muted" style="font-size:13px">${T('अभी कोई काम नहीं जुड़ा','No work items linked yet')}</div>`}</section>`;
}

/* --- shared bits --- */
function dueChip(t){ if (!t.due) return ''; const d = daysFrom(t.due); const cls = t.status === 'done' ? 'gray' : d < 0 ? 'bad' : d === 0 ? 'warn' : 'gray'; return `<span class="chip ${cls}">${I('cal', 12)}${d === 0 && t.status !== 'done' ? T('आज','Today') : fmtDate(t.due)}</span>`; }
function issueRow(t){
  const a = member(t.assignee);
  return `<button class="li irow" data-act="open-task" data-id="${t.id}" data-say="${esc(t.title + '. ' + tstNm(t.status) + '. ' + (a ? a.name : ''))}">${ttyIc(t.type)}<span class="ikey">${esc(tKey(t))}</span><div class="body"><div class="t1 ${t.status === 'done' ? 'struck' : ''}">${esc(t.title)}</div></div>${t.flag ? `<span class="flagmark" title="flagged">${I('alert', 14)}</span>` : ''}${dueChip(t)}${priIc(t.priority)}${status(tstCls(t.status), tstNm(t.status))}${avatar(a, 26)}</button>`;
}
function card(t){
  const a = member(t.assignee), nc = S.comments.filter(c => c.task === t.id).length, ck = t.checklist || [], done = ck.filter(c => c.done).length;
  return `<div class="tcard ${t.flag ? 'flagged' : ''}" draggable="${canEditTask(t)}" data-tid="${t.id}" data-act="open-task" data-id="${t.id}" data-say="${esc(t.title + '. ' + (a ? a.name : T('किसी को नहीं दिया','unassigned')))}">
    <div class="tc-title">${esc(t.title)}</div>
    ${(t.labels || []).length || t.link || t.due || t.flag ? `<div class="tc-chips">${t.flag ? `<span class="chip bad">${I('alert', 12)}${T('रुका','Blocked')}</span>` : ''}${(t.labels || []).slice(0, 3).map(l => `<span class="chip lbl">${esc(l)}</span>`).join('')}${t.link ? `<span class="chip">${esc(linkTxt(t.link))}</span>` : ''}${dueChip(t)}</div>` : ''}
    <div class="tc-foot">${ttyIc(t.type)}<span class="ikey ${t.status === 'done' ? 'struck' : ''}">${esc(tKey(t))}</span>${priIc(t.priority)}${ck.length ? `<span class="meta">${I('check', 12)}${done}/${ck.length}</span>` : ''}${nc ? `<span class="meta">${I('msg', 12)}${nc}</span>` : ''}<span class="sp"></span>${t.points ? `<span class="pts">${t.points}</span>` : ''}${avatar(a, 26)}</div>
  </div>`;
}

/* --- notifications for the signed-in person --- */
const seenKey = () => 'cm_seen_' + (CU?.id || 'x');
const getSeen = () => { try{ return localStorage.getItem(seenKey()) || ''; }catch(e){ return ''; } };
const setSeen = () => { try{ localStorage.setItem(seenKey(), nowISO()); }catch(e){} };
function myNotes(){
  if (!CU) return [];
  const out = [], mine = new Set(S.tasks.filter(t => t.assignee === CU.id || t.reporter === CU.id || (t.watchers || []).includes(CU.id)).map(t => t.id));
  for (const l of S.tlog) if (l.field === 'assignee' && l.to === CU.id && l.by !== CU.id){ const t = task(l.task); if (t) out.push({at: l.at, ic: 'users', who: member(l.by), t, txt: T('ने आपको काम दिया','assigned you')}); }
  for (const c of S.comments) if (c.by !== CU.id){ const t = task(c.task); if (!t) continue;
    if ((c.mentions || []).includes(CU.id)) out.push({at: c.at, ic: 'msg', who: member(c.by), t, txt: T('ने आपको टैग किया','mentioned you')});
    else if (mine.has(c.task)) out.push({at: c.at, ic: 'msg', who: member(c.by), t, txt: T('ने कमेंट किया','commented on')}); }
  for (const l of S.tlog) if (l.field === 'status' && l.by !== CU.id && mine.has(l.task)){ const t = task(l.task); if (t) out.push({at: l.at, ic: 'refresh', who: member(l.by), t, txt: `${T('ने स्थिति बदली','moved')} → ${tstNm(l.to)}`}); }
  return out.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 60);
}
const unreadNotes = () => { const s = getSeen(); return myNotes().filter(n => n.at > s).length; };
function myTaskAlerts(){
  if (!CU) return [];
  return S.tasks.filter(t => t.assignee === CU.id && t.status !== 'done' && t.due && t.due <= today()).map(t => ({sev: t.due < today() ? 'red' : 'amber', ic: 'clip', t: `${t.due < today() ? T('काम लेट है','Overdue task') : T('आज का काम','Due today')}: ${esc(tKey(t))}`, d: esc(t.title), dsay: t.title, act: 'open-task', id: t.id}));
}

/* ================= VIEWS ================= */
let tf = {q: '', who: [], mine: false, type: '', pri: '', scope: 'sprint'}, teamTab = 'members', myTab = 'today', issuesTab = 'open';
function filtered(list){
  const q = tf.q.trim().toLowerCase();
  return list.filter(t => (!q || `${t.key} ${t.title} ${(t.labels || []).join(' ')} ${linkTxt(t.link)}`.toLowerCase().includes(q))
    && (!tf.who.length || tf.who.includes(t.assignee || 'none')) && (!tf.mine || t.assignee === CU?.id) && (!tf.type || t.type === tf.type) && (!tf.pri || t.priority === tf.pri));
}
function filterBar(showScope){
  const ms = activeMembers();
  return `<div class="fbar">
    <label class="searchbox" style="min-width:min(240px,100%)">${I('search', 16)}<input id="tf_q" value="${esc(tf.q)}" placeholder="${T('काम खोजो…','Search work…')}" aria-label="search"></label>
    <div class="avstack">${ms.map(m => `<button class="${tf.who.includes(m.id) ? 'on' : ''}" data-act="tf-who" data-v="${m.id}" title="${esc(m.name)}">${avatar(m, 32, 1)}</button>`).join('')}<button class="${tf.who.includes('none') ? 'on' : ''}" data-act="tf-who" data-v="none" title="${T('किसी को नहीं','Unassigned')}">${avatar(null, 32)}</button></div>
    <button class="btn sm ${tf.mine ? 'pri' : ''}" data-act="tf-mine">${T('सिर्फ़ मेरे काम','Only my issues')}</button>
    <select class="sel" id="tf_type" aria-label="type"><option value="">${T('सब प्रकार','All types')}</option>${TTY.map(([k]) => `<option value="${k}" ${tf.type === k ? 'selected' : ''}>${ttyNm(k)}</option>`).join('')}</select>
    <select class="sel" id="tf_pri" aria-label="priority"><option value="">${T('सब ज़रूरत','All priorities')}</option>${PRI.map(([k]) => `<option value="${k}" ${tf.pri === k ? 'selected' : ''}>${priNm(k)}</option>`).join('')}</select>
    ${showScope ? `<select class="sel" id="tf_scope" aria-label="scope"><option value="sprint" ${tf.scope === 'sprint' ? 'selected' : ''}>${T('चालू स्प्रिंट','Active sprint')}</option><option value="all" ${tf.scope === 'all' ? 'selected' : ''}>${T('सारे खुले काम','All open work')}</option></select>` : ''}
    ${tf.q || tf.who.length || tf.mine || tf.type || tf.pri ? `<button class="btn sm ghost" data-act="tf-clear">${T('फ़िल्टर हटाओ','Clear filters')}</button>` : ''}
  </div>`;
}

V.board = () => {
  const sp = activeSprint();
  let base = tf.scope === 'sprint' && sp ? S.tasks.filter(t => t.sprint === sp.id) : S.tasks.filter(t => t.status !== 'done' || (t.doneAt || t.updatedAt || '') >= addDays(today(), -14));
  const list = filtered(base), cols = TST.map(([k]) => ({k, items: list.filter(t => t.status === k).sort((a, b) => (PRI.findIndex(p => p[0] === a.priority) - PRI.findIndex(p => p[0] === b.priority)) || (a.order || 0) - (b.order || 0))}));
  const pts = sum(base, t => +t.points || 0), donePts = sum(base.filter(t => t.status === 'done'), t => +t.points || 0);
  return `${pageHd([T('टीम का काम','Team work'), T('बोर्ड','Board')], sp && tf.scope === 'sprint' ? esc(sp.name) : T('बोर्ड','Board'),
      sp && tf.scope === 'sprint' ? `${esc(sp.goal || '')} · ${fmtDate(sp.start)} – ${fmtDate(sp.end)} · ${Math.max(0, daysFrom(sp.end))} ${T('दिन बाकी','days left')}` : T('टीम का सारा खुला काम','All open work for the team'),
      `${sp && tf.scope === 'sprint' ? `<div class="sprint-prog" title="${donePts}/${pts}"><span>${T('पूरा','Done')} ${pts ? Math.round(donePts / pts * 100) : 0}%</span><i><b style="width:${pts ? donePts / pts * 100 : 0}%"></b></i></div>` : ''}${isMgr() && sp ? `<button class="btn" data-act="sp-complete" data-id="${sp.id}">${I('ok', 16)} ${T('स्प्रिंट पूरा करो','Complete sprint')}</button>` : ''}<button class="btn pri" data-act="t-new">${I('plus', 16)} ${T('नया काम','Create')}</button>`)}
  ${filterBar(true)}
  ${!sp && tf.scope === 'sprint' ? `<div class="note info">${I('alert', 16)}<span>${T('कोई स्प्रिंट चालू नहीं है — बैकलॉग में जाकर स्प्रिंट शुरू करो, या "सारे खुले काम" चुनो।','No sprint is running — start one from the Backlog, or switch to "All open work".')}</span></div>` : ''}
  <div class="board">${cols.map(c => `<section class="bcol" data-drop="${c.k}">
    <div class="bcol-hd"><span class="dot ${tstCls(c.k)}"></span>${tstNm(c.k)}<span class="bcount">${c.items.length}</span>${c.k === 'done' ? `<span class="sp"></span>${I('check', 16)}` : ''}</div>
    <div class="bcol-bd">${c.items.map(card).join('') || `<div class="bempty">${T('यहाँ खींचकर लाओ','Drop work here')}</div>`}</div>
    ${c.k !== 'done' ? `<button class="badd" data-act="t-new" data-status="${c.k}">${I('plus', 15)} ${T('काम बनाओ','Create issue')}</button>` : ''}
  </section>`).join('')}</div>`;
};

V.backlog = () => {
  const groups = S.sprints.filter(s => s.state !== 'closed').sort((a, b) => (a.state === 'active' ? 0 : 1) - (b.state === 'active' ? 0 : 1) || (a.start || '').localeCompare(b.start || ''));
  const back = filtered(S.tasks.filter(t => !t.sprint && t.status !== 'done'));
  const sel = t => isMgr() ? `<select class="sel sm" data-tmove="${t.id}" aria-label="sprint"><option value="">${T('बैकलॉग','Backlog')}</option>${groups.map(g => `<option value="${g.id}" ${t.sprint === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>` : '';
  const rows = list => list.length ? list.map(t => `<div class="brow">${issueRow(t)}${sel(t)}</div>`).join('') : `<div class="empty" style="padding:18px">${T('कोई काम नहीं','No work items')}</div>`;
  return `${pageHd([T('टीम का काम','Team work'), T('बैकलॉग','Backlog')], T('बैकलॉग और स्प्रिंट','Backlog & sprints'), T('आने वाला काम प्लान करो — स्प्रिंट 1–2 हफ़्ते का होता है','Plan upcoming work — a sprint is a 1–2 week block'),
      `${isMgr() ? `<button class="btn" data-act="sp-new">${I('plus', 16)} ${T('नया स्प्रिंट','Create sprint')}</button>` : ''}<button class="btn pri" data-act="t-new">${I('plus', 16)} ${T('नया काम','Create')}</button>`)}
  ${filterBar(false)}
  ${groups.map(g => { const ts2 = filtered(S.tasks.filter(t => t.sprint === g.id)), pts = sum(ts2, t => +t.points || 0), dn = ts2.filter(t => t.status === 'done').length;
    return `<section class="card"><div class="card-hd"><h2>${esc(g.name)}</h2>${g.state === 'active' ? status('good', T('चालू','Active')) : status('gray', T('आने वाला','Planned'))}<span class="muted" style="font-size:13px">${fmtDate(g.start)} – ${fmtDate(g.end)} · ${ts2.length} ${T('काम','issues')} · ${pts} ${T('पॉइंट','pts')} · ${dn} ${T('पूरे','done')}</span><span class="sp"></span>
      ${isMgr() ? (g.state === 'active' ? `<button class="btn sm" data-act="sp-complete" data-id="${g.id}">${T('स्प्रिंट पूरा करो','Complete sprint')}</button>` : `<button class="btn sm pri" data-act="sp-start" data-id="${g.id}" ${activeSprint() ? 'disabled title="Another sprint is active"' : ''}>${T('स्प्रिंट शुरू करो','Start sprint')}</button>`) : ''}
      ${isMgr() ? `<button class="x" data-act="sp-edit" data-id="${g.id}" aria-label="edit">${I('edit', 15)}</button>` : ''}</div>
      ${g.goal ? `<div class="card-bd muted" style="padding-block:10px 0;font-size:13px">${I('trend', 14)} ${esc(g.goal)}</div>` : ''}<div class="blist">${rows(ts2)}</div></section>`; }).join('')}
  <section class="card"><div class="card-hd"><h2>${T('बैकलॉग','Backlog')}</h2><span class="count">${back.length}</span></div><div class="blist">${rows(back)}</div></section>`;
};

V.issues = () => {
  let list = S.tasks.slice();
  if (issuesTab === 'open') list = list.filter(t => t.status !== 'done'); if (issuesTab === 'done') list = list.filter(t => t.status === 'done');
  if (issuesTab === 'unassigned') list = list.filter(t => !t.assignee && t.status !== 'done'); if (issuesTab === 'overdue') list = list.filter(taskOverdue);
  const tab = (k, l) => `<button class="${issuesTab === k ? 'on' : ''}" data-act="it-tab" data-v="${k}">${l}</button>`;
  const cols = [
    {k: 'k', label: T('नंबर','Key'), sort: t => +String(t.key).split('-')[1] || 0, cell: t => `<span class="row" style="gap:6px;flex-wrap:nowrap">${ttyIc(t.type)}<span class="ikey">${esc(tKey(t))}</span></span>`},
    {k: 's', label: T('काम','Summary'), sort: t => t.title.toLowerCase(), cell: t => `<div class="cell-main">${esc(t.title)}${t.flag ? ` <span class="flagmark">${I('alert', 13)}</span>` : ''}</div><div class="cell-sub">${(t.labels || []).map(esc).join(' · ')}${t.link ? ' · ' + esc(linkTxt(t.link)) : ''}</div>`},
    {k: 'st', label: T('स्थिति','Status'), sort: t => TST.findIndex(x => x[0] === t.status), cell: t => status(tstCls(t.status), tstNm(t.status))},
    {k: 'p', label: T('ज़रूरत','Priority'), sort: t => PRI.findIndex(x => x[0] === t.priority), cell: t => `<span class="row" style="gap:6px;flex-wrap:nowrap">${priIc(t.priority)}${priNm(t.priority)}</span>`},
    {k: 'a', label: T('किसको','Assignee'), sort: t => member(t.assignee)?.name || '~', cell: t => { const m = member(t.assignee); return `<span class="row" style="gap:8px;flex-wrap:nowrap">${avatar(m, 26)}${esc(m?.name || T('किसी को नहीं','Unassigned'))}</span>`; }},
    {k: 'd', label: T('आख़िरी तारीख','Due'), sort: t => t.due || '9999', cell: t => dueChip(t) || '<span class="muted">—</span>'},
    {k: 'u', label: T('बदला','Updated'), sort: t => t.updatedAt || '', cell: t => `<span class="muted">${fmtDate((t.updatedAt || t.createdAt || '').slice(0, 10))}</span>`}];
  return `${pageHd([T('टीम का काम','Team work'), T('सारे काम','All issues')], T('सारे काम','All issues'), T('टीम का हर काम — खोजो, छाँटो, खोलो','Every work item — search, sort and open'), `<button class="btn pri" data-act="t-new">${I('plus', 16)} ${T('नया काम','Create')}</button>`)}
  ${dataTable({id: 'issues', title: T('काम','Work items'), cols, rows: list, search: t => `${t.key} ${t.title} ${(t.labels || []).join(' ')} ${member(t.assignee)?.name || ''} ${linkTxt(t.link)}`, ph: T('नंबर, नाम, लेबल…','Key, summary, label…'),
    tools: `<div class="tabs">${tab('open', T('खुले','Open'))}${tab('overdue', T('लेट','Overdue'))}${tab('unassigned', T('बिना मालिक','Unassigned'))}${tab('done', T('पूरे','Done'))}${tab('all', T('सब','All'))}</div>`,
    rowAttrs: t => `data-act="open-task" data-id="${t.id}" data-say="${esc(t.title)}" class="${taskOverdue(t) ? 'flag-bad' : t.flag ? 'flag-warn' : ''}"`})}`;
};

V.mywork = () => {
  if (!CU) return '';
  const mine = S.tasks.filter(t => t.assignee === CU.id), open = mine.filter(t => t.status !== 'done');
  const todayL = open.filter(t => t.status === 'progress' || t.status === 'review' || (t.due && t.due <= today()) || t.flag);
  const over = open.filter(taskOverdue), next = open.filter(t => !todayL.includes(t)).sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
  const wk = addDays(today(), -7), doneWk = mine.filter(t => t.status === 'done' && (t.doneAt || '').slice(0, 10) >= wk);
  const reported = S.tasks.filter(t => t.reporter === CU.id && t.assignee !== CU.id && t.status !== 'done');
  const h = new Date().getHours(), greet = h < 12 ? T('सुप्रभात','Good morning') : h < 17 ? T('नमस्ते','Good afternoon') : T('शुभ संध्या','Good evening');
  const notes = myNotes().slice(0, 8), seen = getSeen();
  const tab = (k, l, n) => `<button class="${myTab === k ? 'on' : ''}" data-act="my-tab" data-v="${k}">${l}${n ? ` <span class="bcount">${n}</span>` : ''}</button>`;
  const shown = myTab === 'today' ? todayL : myTab === 'next' ? next : myTab === 'reported' ? reported : doneWk;
  const said = `${greet} ${CU.name}. ${T('आज','Today')} ${todayL.length} ${T('काम','tasks')}. ${over.length} ${T('लेट','overdue')}.`;
  return `${pageHd([T('टीम का काम','Team work'), T('मेरा काम','My work')], `${greet}, ${esc(CU.name.split(' ')[0])}`, `${new Date().toLocaleDateString(hi() ? 'hi-IN' : 'en-IN', {weekday: 'long', day: 'numeric', month: 'long'})} · ${troleNm(CU.role)}${CU.title ? ' · ' + esc(CU.title) : ''}`,
      `<button class="btn" data-say="${esc(said)}">${I('vol', 16)} ${T('सुनो','Listen')}</button><button class="btn pri" data-act="t-new" data-assignee="${CU.id}">${I('plus', 16)} ${T('नया काम','Create')}</button>`)}
  <div class="stats">${stat('clip', 'blue', open.length, T('मेरे खुले काम','My open work'), '', `data-act="my-tab" data-v="next"`)}${stat('clock', 'amber', todayL.length, T('आज का काम','Today'), '', `data-act="my-tab" data-v="today"`)}${stat('alert', 'red', over.length, T('लेट','Overdue'), '', `data-act="my-tab" data-v="today"`)}${stat('ok', 'green', doneWk.length, T('इस हफ़्ते पूरे','Done this week'), '', `data-act="my-tab" data-v="done"`)}</div>
  <div class="grid2">
    <section class="card"><div class="card-hd"><div class="tabs">${tab('today', T('आज','Today'), todayL.length)}${tab('next', T('आगे','Up next'), next.length)}${tab('reported', T('मैंने दिए','Reported by me'), reported.length)}${tab('done', T('पूरे','Done'), doneWk.length)}</div></div>
      <div class="blist">${shown.length ? shown.map(issueRow).join('') : `<div class="empty">${I('ok', 26)}<div style="margin-top:6px">${myTab === 'today' ? T('आज के लिए सब पूरा!','Nothing due today — nice!') : T('कुछ नहीं','Nothing here')}</div></div>`}</div></section>
    <section class="card" style="align-self:start"><div class="card-hd"><h2>${T('सूचनाएँ','Notifications')}</h2><span class="sp"></span>${notes.some(n => n.at > seen) ? `<button class="btn sm" data-act="notes-read">${T('सब पढ़ लिया','Mark all read')}</button>` : ''}</div>
      <div class="attn">${notes.map(n => noteRow(n, seen)).join('') || `<div class="empty">${T('कोई नई सूचना नहीं','No notifications')}</div>`}</div></section>
  </div>`;
};
const noteRow = (n, seen) => `<button data-act="open-task" data-id="${n.t.id}" class="${n.at > seen ? 'unread' : ''}">${avatar(n.who, 32)}<span style="min-width:0;flex:1"><b>${esc(n.who?.name || T('कोई','Someone'))} <span style="font-weight:400">${n.txt}</span> ${esc(tKey(n.t))}</b><small>${esc(n.t.title)} · ${fmtDT(n.at)}</small></span>${n.at > seen ? '<span class="udot"></span>' : ''}</button>`;

V.team = () => {
  const ms = S.members.filter(m => m.status !== 'removed'), act = ms.filter(m => m.status === 'active'), pend = ms.filter(m => m.status === 'pending');
  const openT = S.tasks.filter(t => t.status !== 'done'), wk = addDays(today(), -7);
  const load = m => { const o = openT.filter(t => t.assignee === m.id); return {o: o.length, p: o.filter(t => t.status === 'progress' || t.status === 'review').length, od: o.filter(taskOverdue).length, d: S.tasks.filter(t => t.assignee === m.id && t.status === 'done' && (t.doneAt || '').slice(0, 10) >= wk).length, pts: sum(o, t => +t.points || 0)}; };
  const tab = (k, l) => `<button class="${teamTab === k ? 'on' : ''}" data-act="team-tab" data-v="${k}">${l}</button>`;
  let body = '';
  if (teamTab === 'members'){
    const cols = [
      {k: 'n', label: T('सदस्य','Member'), sort: m => m.name.toLowerCase(), cell: m => `<div class="cellp">${avatar(m, 36)}<div><div class="cell-main">${esc(m.name)}${m.id === CU?.id ? ` <span class="pill">${T('आप','You')}</span>` : ''}</div><div class="cell-sub">${esc([m.title, deptNm(m.dept)].filter(Boolean).join(' · ') || m.email || '')}</div></div></div>`},
      {k: 'r', label: T('टीम रोल','Team role'), sort: m => m.role, cell: m => status(m.role === 'admin' ? 'violet' : m.role === 'manager' ? 'info' : 'gray', troleNm(m.role))},
      {k: 'e', label: T('ERP पहुँच','ERP access'), cell: m => `<span class="muted">${erpNm(m.erp)}</span>`},
      {k: 'o', label: T('खुले','Open'), cls: 'c', sort: m => load(m).o, cell: m => `<b class="num">${load(m).o}</b>`},
      {k: 'p', label: T('चल रहे','In progress'), cls: 'c', sort: m => load(m).p, cell: m => `<span class="num">${load(m).p}</span>`},
      {k: 'od', label: T('लेट','Overdue'), cls: 'c', sort: m => load(m).od, cell: m => load(m).od ? `<span class="money-neg num">${load(m).od}</span>` : '<span class="muted">0</span>'},
      {k: 'd', label: T('हफ़्ते में पूरे','Done (7d)'), cls: 'c', sort: m => load(m).d, cell: m => `<span class="money-pos num">${load(m).d}</span>`},
      {k: 's', label: T('स्थिति','Status'), sort: m => m.status, cell: m => m.status === 'active' ? status('good', T('चालू','Active')) : m.status === 'invited' ? status('info', T('बुलाया','Invited')) : status('warn', T('मंज़ूरी बाकी','Pending'))},
      {k: 'act', label: T('काम','Action'), cls: 'r', act: 1, cell: m => `<span class="row" style="gap:6px;justify-content:flex-end;flex-wrap:nowrap">${m.status === 'active' && isMgr() ? `<button class="btn sm" data-act="t-new" data-assignee="${m.id}">${I('plus', 14)} ${T('काम दो','Assign')}</button>` : ''}${isAdmin() ? `<button class="x" data-act="m-edit" data-id="${m.id}" aria-label="edit">${I('edit', 15)}</button>` : ''}</span>`}];
    body = `${pend.length && isAdmin() ? `<section class="card"><div class="card-hd"><h2>${T('जुड़ने की अर्ज़ी','Join requests')}</h2><span class="count" style="color:var(--warning);background:var(--warning-50);border-color:var(--warning-200)">${pend.length}</span></div>
      <div class="attn">${pend.map(m => `<div class="req">${avatar(m, 36)}<span style="flex:1;min-width:0"><b>${esc(m.name)}</b><small>${esc([m.email, m.title, deptNm(m.dept)].filter(Boolean).join(' · '))} · ${fmtDT(m.joined || nowISO())}</small></span><button class="btn sm good" data-act="m-approve" data-id="${m.id}">${I('check', 14)} ${T('मंज़ूर','Approve')}</button><button class="btn sm bad" data-act="m-reject" data-id="${m.id}">${T('मना','Decline')}</button></div>`).join('')}</div></section>` : ''}
    ${dataTable({id: 'members', title: T('टीम के सदस्य','Team members'), cols, rows: ms, search: m => `${m.name} ${m.email || ''} ${m.title || ''} ${deptNm(m.dept)}`, ph: T('नाम, विभाग…','Name, department…'), rowAttrs: m => `data-say="${esc(m.name + '. ' + troleNm(m.role))}"`})}`;
  } else if (teamTab === 'plan'){
    const planOf = m => openT.filter(t => t.assignee === m.id && (t.status === 'progress' || t.status === 'review' || (t.due && t.due <= today())));
    const unplanned = openT.filter(t => !t.assignee || !(t.status === 'progress' || t.status === 'review' || (t.due && t.due <= today()))).filter(t => !t.assignee || isMgr()).sort((a, b) => PRI.findIndex(p => p[0] === a.priority) - PRI.findIndex(p => p[0] === b.priority));
    body = `<div class="note info">${I('alert', 16)}<span>${T('काम को किसी सदस्य के कॉलम में खींचो — वो उसे आज के लिए मिल जाएगा। फ़ोन पर काम खोलकर "किसको दिया" बदलो।','Drag a work item onto a person — it is assigned to them for today. On a phone, open the item and change the assignee.')}</span></div>
    <div class="board plan">
      <section class="bcol"><div class="bcol-hd">${I('clip', 16)} ${T('बाकी / बिना प्लान','Not planned')}<span class="bcount">${unplanned.length}</span></div><div class="bcol-bd">${unplanned.map(card).join('') || `<div class="bempty">${T('सब प्लान हो गया','Everything is planned')}</div>`}</div></section>
      ${act.map(m => { const pl = planOf(m), pts = sum(pl, t => +t.points || 0); return `<section class="bcol" data-dropm="${m.id}"><div class="bcol-hd">${avatar(m, 26)}<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.name)}</span><span class="bcount">${pl.length}</span>${pts ? `<span class="pts">${pts}</span>` : ''}</div><div class="bcol-bd">${pl.map(card).join('') || `<div class="bempty">${T('यहाँ काम खींचो','Drop work here')}</div>`}</div></section>`; }).join('')}
    </div>`;
  } else {
    const y = addDays(today(), -1);
    body = `<div class="grid2 even">${act.map(m => { const done = S.tasks.filter(t => t.assignee === m.id && t.status === 'done' && (t.doneAt || '').slice(0, 10) >= y), doing = openT.filter(t => t.assignee === m.id && (t.status === 'progress' || t.status === 'review')), blocked = openT.filter(t => t.assignee === m.id && t.flag);
      const sec = (ic, cls, l, arr) => `<div class="su-sec"><div class="su-h"><span class="sq ${cls} sm">${I(ic, 14)}</span>${l}<span class="bcount">${arr.length}</span></div>${arr.length ? arr.map(t => `<button class="su-i" data-act="open-task" data-id="${t.id}"><span class="ikey">${esc(tKey(t))}</span>${esc(t.title)}</button>`).join('') : `<div class="muted" style="font-size:12.5px;padding:2px 0 2px 40px">—</div>`}</div>`;
      return `<section class="card"><div class="card-hd">${avatar(m, 32)}<div style="min-width:0;flex:1"><h2 style="font-size:15px">${esc(m.name)}</h2><div class="cell-sub">${esc(m.title || troleNm(m.role))}</div></div></div><div class="card-bd" style="display:flex;flex-direction:column;gap:10px">
        ${sec('ok', 'green', T('कल से अब तक पूरा','Done since yesterday'), done)}${sec('refresh', 'blue', T('अभी चल रहा','Working on'), doing)}${sec('alert', 'red', T('रुकावट','Blocked'), blocked)}</div></section>`; }).join('')}</div>`;
  }
  return `${pageHd([T('टीम का काम','Team work'), T('टीम','Team')], T('टीम','Team'), T('सदस्य, रोज़ का प्लान और स्टैंडअप','Members, daily plan and stand-up'), isAdmin() ? `<button class="btn pri" data-act="m-add">${I('plus', 16)} ${T('सदस्य जोड़ो','Add member')}</button>` : '')}
  <div class="stats">${stat('users', 'blue', act.length, T('चालू सदस्य','Active members'), '')}${stat('clock', 'amber', pend.length, T('मंज़ूरी बाकी','Pending approval'), '')}${stat('clip', 'teal', openT.length, T('खुले काम','Open work items'), `${openT.filter(t => !t.assignee).length} ${T('बिना मालिक','unassigned')}`)}${stat('alert', 'red', openT.filter(taskOverdue).length, T('लेट काम','Overdue work'), '')}</div>
  <div class="tabs" style="align-self:flex-start">${tab('members', T('सदस्य','Members'))}${tab('plan', T('आज का प्लान','Daily plan'))}${tab('standup', T('स्टैंडअप','Stand-up'))}</div>
  ${body}`;
};

/* ================= DRAWERS ================= */
SH.task = () => {
  const t = task(sheet.id); if (!t) return closeMissing();
  const ed = canEditTask(t), a = member(t.assignee), r = member(t.reporter), ck = t.checklist || [], dn = ck.filter(c => c.done).length;
  const cm = commentsOf(t.id), hist = S.tlog.filter(l => l.task === t.id).sort((x, y) => y.at.localeCompare(x.at)), tab = sheet.tab || 'comments';
  const watching = (t.watchers || []).includes(CU?.id);
  const sel = (id, opts, v, dis) => `<select class="sel" data-tf="${id}" ${dis ? 'disabled' : ''}>${opts.map(([k, l]) => `<option value="${k}" ${String(v ?? '') === String(k) ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  const memOpts = [['', T('किसी को नहीं','Unassigned')], ...activeMembers().map(m => [m.id, m.name])];
  const spOpts = [['', T('बैकलॉग','Backlog')], ...S.sprints.filter(s => s.state !== 'closed' || s.id === t.sprint).map(s => [s.id, s.name])];
  const mentionHL = txt => esc(txt).replace(/@([\p{L}\p{N}][\p{L}\p{N} .]{0,40})/gu, (m0) => { const nm = m0.slice(1); const hit = S.members.find(m => nm.startsWith(m.name)); return hit ? `<span class="mention">@${esc(hit.name)}</span>${esc(nm.slice(hit.name.length))}` : m0; });
  return `<div class="sheet-hd"><h2>${ttyIc(t.type)}<span class="ikey" style="font-size:14px">${esc(tKey(t))}</span></h2>
    <button class="x ${watching ? 'on' : ''}" data-act="t-watch" data-id="${t.id}" title="${T('देखते रहो','Watch')}" aria-label="watch">${I(watching ? 'bell' : 'bell', 16)}</button>
    ${isMgr() || t.reporter === CU?.id ? `<button class="x ${armed === 'del-task' ? 'armed-x' : ''}" data-act="t-del" data-id="${t.id}" title="${armed === 'del-task' ? T('पक्का? फिर दबाओ','Press again to delete') : T('मिटाओ','Delete')}" aria-label="delete">${I('trash', 16)}</button>` : ''}
    <button class="x" data-act="close" aria-label="close">${I('x', 18)}</button></div>
  ${armed === 'del-task' ? `<div class="note" style="border-color:var(--danger-200);background:var(--danger-50)">${I('alert', 16)}<span>${T('मिटाने के लिए कचरे का बटन फिर दबाओ','Press the bin again to delete this item')}</span></div>` : ''}
  <div class="issue">
    <div class="issue-main">
      ${ed ? `<input class="ititle" data-tf="title" value="${esc(t.title)}" aria-label="summary">` : `<h1 class="ititle">${esc(t.title)}</h1>`}
      <div class="row" style="gap:8px">
        ${ed ? `<select class="sel stsel st-${tstCls(t.status)}" data-tf="status" aria-label="status">${TST.map(([k]) => `<option value="${k}" ${t.status === k ? 'selected' : ''}>${tstNm(k)}</option>`).join('')}</select>` : status(tstCls(t.status), tstNm(t.status))}
        ${ed && t.assignee !== CU?.id ? `<button class="btn sm" data-act="t-me" data-id="${t.id}">${I('users', 14)} ${T('मुझे दो','Assign to me')}</button>` : ''}
        ${ed ? `<button class="btn sm ${t.flag ? 'armed' : ''}" data-act="t-flag" data-id="${t.id}">${I('alert', 14)} ${t.flag ? T('रुकावट हटाओ','Remove flag') : T('रुका हुआ है','Flag as blocked')}</button>` : ''}
        ${t.link ? linkChip(t.link) : ''}
      </div>
      <section class="isec"><div class="row"><h3 class="dr-sec">${T('विवरण','Description')}</h3><span class="sp"></span>${ed && !sheet.editDesc ? `<button class="btn sm ghost" data-act="t-desc-edit">${I('edit', 14)} ${T('बदलो','Edit')}</button>` : ''}</div>
        ${sheet.editDesc ? `<form class="form" id="descF"><textarea id="t_desc" rows="6" style="min-height:140px">${esc(t.desc || '')}</textarea><div class="row"><button class="btn pri sm" type="submit">${T('सेव करो','Save')}</button><button class="btn sm" type="button" data-act="t-desc-cancel">${T('रहने दो','Cancel')}</button></div></form>`
          : `<div class="idesc">${t.desc ? esc(t.desc) : `<span class="muted">${T('कोई विवरण नहीं','No description yet')}</span>`}</div>`}</section>
      <section class="isec"><div class="row"><h3 class="dr-sec">${T('चेकलिस्ट','Checklist')}</h3>${ck.length ? `<span class="muted" style="font-size:12.5px">${dn}/${ck.length}</span>` : ''}</div>
        ${ck.length ? `<div class="bar" style="max-width:none;height:6px"><i style="width:${dn / ck.length * 100}%"></i></div>` : ''}
        <div class="cklist">${ck.map((c, k) => `<div class="ck ${c.done ? 'done' : ''}"><button class="cbox" data-act="t-ck" data-k="${k}" ${ed ? '' : 'disabled'} aria-label="toggle">${c.done ? I('check', 14) : ''}</button><span>${esc(c.text)}</span>${ed ? `<button class="x sm" data-act="t-ck-del" data-k="${k}" aria-label="remove">${I('x', 13)}</button>` : ''}</div>`).join('')}</div>
        ${ed ? `<form class="ck-add" id="ckF"><input id="ck_text" placeholder="${T('नया कदम जोड़ो…','Add a step…')}" autocomplete="off"><button class="btn sm" type="submit">${I('plus', 14)}</button></form>` : ''}</section>
      <section class="isec"><div class="tabs">${[['comments', T('कमेंट','Comments') + ` (${cm.length})`], ['history', T('इतिहास','History')]].map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-act="t-tab" data-v="${k}">${l}</button>`).join('')}</div>
        ${tab === 'comments' ? `
        <form class="cform" id="cmtF">${avatar(CU, 32)}<div style="flex:1;min-width:0"><textarea id="c_text" rows="3" placeholder="${T('कमेंट लिखो… किसी को टैग करने के लिए नीचे नाम दबाओ','Add a comment… tap a name below to @mention')}">${esc(sheet.editC ? (S.comments.find(c => c.id === sheet.editC)?.text || '') : '')}</textarea>
          <div class="row" style="gap:6px;margin-top:6px"><span class="muted" style="font-size:12px">@</span>${activeMembers().filter(m => m.id !== CU?.id).map(m => `<button type="button" class="mchip" data-act="c-mention" data-v="${esc(m.name)}">${avatar(m, 18)}${esc(m.name.split(' ')[0])}</button>`).join('')}<span class="sp"></span>${canListen() ? `<button type="button" class="btn sm" data-act="c-mic" aria-label="speak">${I('mic', 14)}</button>` : ''}${sheet.editC ? `<button type="button" class="btn sm" data-act="c-cancel">${T('रहने दो','Cancel')}</button>` : ''}<button class="btn pri sm" type="submit">${sheet.editC ? T('सेव करो','Save') : T('भेजो','Comment')}</button></div></div></form>
        <div class="clist">${cm.slice().reverse().map(c => { const m = member(c.by); return `<div class="cmt">${avatar(m, 32)}<div style="flex:1;min-width:0"><div class="cmt-h"><b>${esc(m?.name || T('कोई','Someone'))}</b><span class="muted">${fmtDT(c.at)}${c.edited ? ' · ' + T('बदला गया','edited') : ''}</span><span class="sp"></span>${c.by === CU?.id ? `<button class="lnk" data-act="c-edit" data-id="${c.id}">${T('बदलो','Edit')}</button><button class="lnk ${armed === 'dc-' + c.id ? 'danger' : ''}" data-act="c-del" data-id="${c.id}">${armed === 'dc-' + c.id ? T('पक्का?','Sure?') : T('मिटाओ','Delete')}</button>` : ''}</div><div class="cmt-b" data-say="${esc(c.text)}">${mentionHL(c.text)}</div></div></div>`; }).join('') || `<div class="muted" style="font-size:13px;padding:6px 0">${T('अभी कोई कमेंट नहीं','No comments yet')}</div>`}</div>`
        : `<div class="clist">${hist.map(l => { const m = member(l.by); return `<div class="cmt">${avatar(m, 28)}<div style="flex:1;min-width:0;font-size:13px"><b>${esc(m?.name || T('कोई','Someone'))}</b> ${l.field === 'created' ? T('ने ये काम बनाया','created this item') : `${T('ने बदला','changed')} <b>${FIELD_NM(l.field)}</b>${l.field !== 'desc' ? `: <span class="muted">${esc(fieldTxt(l.field, l.from))}</span> → <span>${esc(fieldTxt(l.field, l.to))}</span>` : ''}`}<div class="muted" style="font-size:12px">${fmtDT(l.at)}</div></div></div>`; }).join('')}</div>`}
      </section>
    </div>
    <aside class="issue-side">
      <div class="fld"><small>${T('किसको दिया','Assignee')}</small><div class="row" style="gap:8px;flex-wrap:nowrap">${avatar(a, 28)}${ed ? sel('assignee', memOpts, t.assignee) : `<b>${esc(a?.name || T('किसी को नहीं','Unassigned'))}</b>`}</div></div>
      <div class="fld"><small>${T('किसने बनाया','Reporter')}</small><div class="row" style="gap:8px;flex-wrap:nowrap">${avatar(r, 28)}<b>${esc(r?.name || '—')}</b></div></div>
      <div class="fld"><small>${T('ज़रूरत','Priority')}</small><div class="row" style="gap:6px;flex-wrap:nowrap">${priIc(t.priority)}${ed ? sel('priority', PRI.map(([k]) => [k, priNm(k)]), t.priority) : `<b>${priNm(t.priority)}</b>`}</div></div>
      <div class="fld"><small>${T('प्रकार','Type')}</small><div class="row" style="gap:6px;flex-wrap:nowrap">${ttyIc(t.type)}${ed ? sel('type', TTY.map(([k]) => [k, ttyNm(k)]), t.type) : `<b>${ttyNm(t.type)}</b>`}</div></div>
      <div class="fld"><small>${T('आख़िरी तारीख','Due date')}</small>${ed ? `<input class="sel" type="date" data-tf="due" value="${esc(t.due || '')}">` : `<b>${t.due ? fmtDate(t.due) : '—'}</b>`}${taskOverdue(t) ? `<span class="money-neg" style="font-size:12px">${-daysFrom(t.due)} ${T('दिन लेट','days overdue')}</span>` : ''}</div>
      <div class="fld"><small>${T('स्प्रिंट','Sprint')}</small>${ed && isMgr() ? sel('sprint', spOpts, t.sprint) : `<b>${esc(sprint(t.sprint)?.name || T('बैकलॉग','Backlog'))}</b>`}</div>
      <div class="fld"><small>${T('पॉइंट (कितना बड़ा काम)','Story points')}</small>${ed ? `<input class="sel" type="number" min="0" max="100" data-tf="points" value="${+t.points || 0}">` : `<b>${+t.points || 0}</b>`}</div>
      <div class="fld"><small>${T('लेबल','Labels')}</small><div class="row" style="gap:6px">${(t.labels || []).map(l => `<span class="chip lbl">${esc(l)}${ed ? `<button class="chip-x" data-act="t-lbl-del" data-v="${esc(l)}" aria-label="remove">×</button>` : ''}</span>`).join('') || '<span class="muted">—</span>'}</div>${ed ? `<form class="ck-add" id="lblF"><input id="lbl_text" placeholder="${T('लेबल जोड़ो','Add label')}" autocomplete="off" list="lblList"><datalist id="lblList">${[...new Set(S.tasks.flatMap(x => x.labels || []))].map(l => `<option value="${esc(l)}">`).join('')}</datalist></form>` : ''}</div>
      <div class="fld"><small>${T('जुड़ा रिकॉर्ड','Linked record')}</small>${t.link ? linkChip(t.link) : '<span class="muted">—</span>'}</div>
      <div class="fld meta"><small>${T('बनाया','Created')} ${fmtDT(t.createdAt)}</small><small>${T('बदला','Updated')} ${fmtDT(t.updatedAt || t.createdAt)}</small></div>
    </aside>
  </div>`;
};

function linkSelect(k, id){
  const opts = k === 'ship' ? S.ships.map(s => [s.id, `${s.ref} · ${party(s.party)?.name || ''}`]) : k === 'txn' ? S.txns.filter(x => x.inv).map(x => [x.id, `${x.inv} · ${party(x.party)?.name || ''}`]) : k === 'party' ? S.parties.map(p => [p.id, p.name]) : k === 'item' ? S.items.map(i => [i.id, i.name]) : [];
  return opts.length ? `<select id="tn_lid">${opts.map(([v, l]) => `<option value="${v}" ${v === id ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>` : '';
}
SH.tnew = () => { const sp = activeSprint(), lk = sheet.lk || '';
  return drHd(T('नया काम बनाओ','Create work item'), esc(S.settings.tkey || 'CM')) + `
  <form class="form" id="tnewF">
    <div><b style="font-size:13px;color:var(--ink-2)">${T('प्रकार','Type')}</b><div class="seg" style="margin-top:6px">${TTY.map(([k]) => `<button type="button" class="${(sheet.type || 'task') === k ? 'on' : ''}" data-act="tn-type" data-v="${k}">${ttyIc(k)} ${ttyNm(k)}</button>`).join('')}</div></div>
    <label>${T('काम क्या है?','Summary')} *<input id="tn_title" required maxlength="200" placeholder="${T('जैसे: EX-2026-0004 का Bill of Lading बनाओ','e.g. Prepare Bill of Lading for EX-2026-0004')}" autocomplete="off"></label>
    <label>${T('विवरण','Description')}<textarea id="tn_desc" rows="4" placeholder="${T('क्या करना है, कैसे करना है…','What needs to be done, and how…')}"></textarea></label>
    <div class="two">
      <label>${T('किसको दो','Assignee')}<select id="tn_assignee"><option value="">${T('किसी को नहीं','Unassigned')}</option>${activeMembers().map(m => `<option value="${m.id}" ${sheet.assignee === m.id ? 'selected' : ''}>${esc(m.name)}${m.id === CU?.id ? ' (' + T('मैं','me') + ')' : ''}</option>`).join('')}</select></label>
      <label>${T('ज़रूरत','Priority')}<select id="tn_pri">${PRI.map(([k]) => `<option value="${k}" ${k === 'medium' ? 'selected' : ''}>${priNm(k)}</option>`).join('')}</select></label>
      <label>${T('स्थिति','Status')}<select id="tn_status">${TST.map(([k]) => `<option value="${k}" ${(sheet.status || 'todo') === k ? 'selected' : ''}>${tstNm(k)}</option>`).join('')}</select></label>
      <label>${T('आख़िरी तारीख','Due date')}<input id="tn_due" type="date" value="${esc(sheet.due || '')}"></label>
      <label>${T('स्प्रिंट','Sprint')}<select id="tn_sprint"><option value="">${T('बैकलॉग','Backlog')}</option>${S.sprints.filter(s => s.state !== 'closed').map(s => `<option value="${s.id}" ${sp && sp.id === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
      <label>${T('पॉइंट','Story points')}<input id="tn_points" type="number" min="0" max="100" value="1"></label>
    </div>
    <label>${T('लेबल (कॉमा से अलग)','Labels (comma separated)')}<input id="tn_labels" placeholder="docs, urgent" autocomplete="off"></label>
    <div class="two"><label>${T('किससे जुड़ा है','Link to')}<select id="tn_lk"><option value="">${T('कुछ नहीं','Nothing')}</option>${[['ship', T('शिपमेंट','Shipment')], ['txn', T('बिल','Invoice / bill')], ['party', T('पार्टी','Party')], ['item', T('माल','Item')]].map(([k, l]) => `<option value="${k}" ${lk === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      ${lk ? `<label>${T('कौन सा','Which one')}${linkSelect(lk, sheet.lid)}</label>` : ''}</div>
    <div class="bottom-bar"><label class="row" style="gap:8px;font-weight:500;flex-direction:row"><input type="checkbox" id="tn_more" style="width:auto;min-height:0"> ${T('एक और बनाओ','Create another')}</label><span class="sp"></span><button class="btn" type="button" data-act="close">${T('रहने दो','Cancel')}</button><button class="btn pri" type="submit">${I('plus', 16)} ${T('बनाओ','Create')}</button></div>
  </form>`; };

SH.sprint = () => { const g = sheet.id ? sprint(sheet.id) : null, n = S.sprints.length + 1;
  return drHd(g ? T('स्प्रिंट बदलो','Edit sprint') : T('नया स्प्रिंट','New sprint')) + `<form class="form" id="sprintF">
    <label>${T('नाम','Name')}<input id="sp_name" required value="${esc(g?.name || `Sprint ${n + 10}`)}"></label>
    <label>${T('लक्ष्य','Goal')}<input id="sp_goal" value="${esc(g?.goal || '')}" placeholder="${T('जैसे: दिसंबर के सारे एक्सपोर्ट समय पर','e.g. Ship all December exports on time')}"></label>
    <div class="two"><label>${T('शुरू','Start')}<input id="sp_start" type="date" value="${esc(g?.start || today())}"></label><label>${T('ख़त्म','End')}<input id="sp_end" type="date" value="${esc(g?.end || addDays(today(), 13))}"></label></div>
    <button class="btn pri" type="submit">${T('सेव करो','Save')}</button></form>`; };

SH.madd = () => drHd(T('सदस्य जोड़ो','Add member')) + `
  ${mode === 'cloud' ? `<div class="note info">${I('users', 16)}<span>${T('अपने संगठन के लोगों को खोजो। जोड़ने के बाद ऊपर Share बटन से उन्हें ये पेज भी शेयर करें — तभी वो खोल पाएँगे।','Search people in your organisation. After adding them, also share this page with them from the Share menu so they can open it.')}</span></div>
  <label class="searchbox">${I('search', 16)}<input id="ms_q" placeholder="${T('नाम से खोजो…','Search by name…')}" autocomplete="off" value="${esc(sheet.q || '')}"></label>
  <div class="list">${(sheet.hits || []).map(h => { const ex = member(h.id); return `<div class="li">${avatar({id: h.id, name: h.name || '?'}, 32)}<div class="body"><div class="t1">${esc(h.name || T('नाम नहीं','No name'))}${h.guest ? ` <span class="pill">${T('मेहमान','Guest')}</span>` : ''}</div><div class="t2">${esc(h.email || '')}</div></div>${ex ? status('good', T('जुड़ा है','Member')) : `<button class="btn sm pri" data-act="m-invite" data-id="${esc(h.id)}" data-name="${esc(h.name || '')}" data-email="${esc(h.email || '')}">${I('plus', 14)} ${T('जोड़ो','Add')}</button>`}</div>`; }).join('') || `<div class="empty">${sheet.searching ? T('खोज रहा हूँ…','Searching…') : T('नाम लिखो','Type a name')}</div>`}</div>`
  : `<div class="note info">${I('lock', 16)}<span>${T('इस कंप्यूटर पर नया खाता बनाओ। सदस्य इसी ईमेल और पासवर्ड से लॉगिन करेगा।','Create an account on this device. The member signs in with this email and password.')}</span></div>`}
  ${mode === 'local' ? `<form class="form" id="maddF">
    <div class="two"><label>${T('पूरा नाम','Full name')}<input id="ma_name" required></label><label>${T('ईमेल','Email')}<input id="ma_email" type="email" required></label>
    <label>${T('पासवर्ड','Temporary password')}<input id="ma_pw" type="text" required minlength="4" value="${esc(sheet.tmp || '')}"></label><label>${T('पद','Job title')}<input id="ma_title"></label>
    <label>${T('विभाग','Department')}<select id="ma_dept">${DEPTS.map(([k]) => `<option value="${k}">${deptNm(k)}</option>`).join('')}</select></label>
    <label>${T('टीम रोल','Team role')}<select id="ma_role">${Object.keys(TROLE).map(k => `<option value="${k}" ${k === 'member' ? 'selected' : ''}>${troleNm(k)}</option>`).join('')}</select></label>
    <label>${T('ERP पहुँच','ERP access')}<select id="ma_erp">${Object.keys(ERP_ACC).map(k => `<option value="${k}" ${k === 'worker' ? 'selected' : ''}>${erpNm(k)}</option>`).join('')}</select></label></div>
    <button class="btn pri" type="submit">${I('plus', 16)} ${T('सदस्य बनाओ','Create member')}</button></form>` : ''}`;

SH.medit = () => { const m = member(sheet.id); if (!m) return closeMissing();
  return drHd(esc(m.name), troleNm(m.role)) + `<div class="dr-hero">${avatar(m, 56)}<div><h3>${esc(m.name)}</h3><div class="muted">${esc(m.email || '')}</div></div></div>
  <form class="form" id="meditF"><div class="two">
    <label>${T('नाम','Name')}<input id="me_name" required value="${esc(m.name)}"></label><label>${T('पद','Job title')}<input id="me_title" value="${esc(m.title || '')}"></label>
    <label>${T('विभाग','Department')}<select id="me_dept">${DEPTS.map(([k]) => `<option value="${k}" ${m.dept === k ? 'selected' : ''}>${deptNm(k)}</option>`).join('')}</select></label>
    <label>${T('टीम रोल','Team role')}<select id="me_role" ${m.id === CU?.id ? 'disabled' : ''}>${Object.keys(TROLE).map(k => `<option value="${k}" ${m.role === k ? 'selected' : ''}>${troleNm(k)}</option>`).join('')}</select></label>
    <label>${T('ERP पहुँच','ERP access')}<select id="me_erp" ${m.id === CU?.id ? 'disabled' : ''}>${Object.keys(ERP_ACC).map(k => `<option value="${k}" ${m.erp === k ? 'selected' : ''}>${erpNm(k)}</option>`).join('')}</select></label>
    ${mode === 'local' ? `<label>${T('नया पासवर्ड (ज़रूरी नहीं)','New password (optional)')}<input id="me_pw" type="text" minlength="4"></label>` : ''}</div>
    <button class="btn pri" type="submit">${T('सेव करो','Save')}</button></form>
  ${m.id !== CU?.id ? `<button class="btn ${armed === 'm-remove' ? 'armed' : 'bad'}" data-act="m-remove" data-id="${m.id}">${I('trash', 16)} ${armed === 'm-remove' ? T('पक्का? फिर दबाओ','Press again to remove') : T('टीम से हटाओ','Remove from team')}</button>` : ''}`; };

SH.account = () => { const m = CU; if (!m) return '';
  return drHd(T('मेरा खाता','My account')) + `<div class="dr-hero">${avatar(m, 60)}<div><h3>${esc(m.name)}</h3><div class="muted">${esc(m.email || (mode === 'cloud' ? T('Claude खाते से लॉगिन','Signed in with your Claude account') : ''))}</div>
    <div class="row" style="gap:6px;margin-top:8px">${status(m.role === 'admin' ? 'violet' : m.role === 'manager' ? 'info' : 'gray', troleNm(m.role))}${status('gray', erpNm(m.erp))}</div></div></div>
  ${m.guest ? '' : `<form class="form" id="profF"><div class="two"><label>${T('नाम','Name')}<input id="pf_name" required value="${esc(m.name)}"></label><label>${T('पद','Job title')}<input id="pf_title" value="${esc(m.title || '')}"></label><label>${T('फ़ोन','Phone')}<input id="pf_phone" value="${esc(m.phone || '')}"></label>
    ${mode === 'local' ? `<label>${T('नया पासवर्ड','New password')}<input id="pf_pw" type="password" minlength="4" autocomplete="new-password"></label>` : ''}</div><button class="btn pri" type="submit">${T('सेव करो','Save')}</button></form>`}
  <div class="act-row"><button data-act="lang"><span class="sq blue">${I('globe', 18)}</span>${hi() ? 'English' : 'हिंदी'}</button><button data-act="voice"><span class="sq teal">${I(P.voice ? 'vol' : 'mute', 18)}</span>${P.voice ? T('आवाज़ बंद करो','Turn voice off') : T('आवाज़ चालू करो','Turn voice on')}</button>
  ${mode === 'local' ? `<button data-act="logout"><span class="sq red">${I('logout', 18)}</span>${T('लॉग आउट','Sign out')}</button>` : ''}</div>`; };

SH.notes = () => { const ns = myNotes(), seen = getSeen(), A = alerts();
  return drHd(T('सूचनाएँ','Notifications')) + `<div class="tabs" style="align-self:flex-start">${[['work', T('टीम का काम','Work') + (unreadNotes() ? ` (${unreadNotes()})` : '')], ['biz', T('धंधा','Business') + ` (${A.length})`]].map(([k, l]) => `<button class="${(sheet.tab || 'work') === k ? 'on' : ''}" data-act="n-tab" data-v="${k}">${l}</button>`).join('')}</div>
  ${(sheet.tab || 'work') === 'work' ? `<section class="card"><div class="card-hd"><h2>${T('आपके लिए','For you')}</h2><span class="sp"></span>${ns.some(n => n.at > seen) ? `<button class="btn sm" data-act="notes-read">${T('सब पढ़ लिया','Mark all read')}</button>` : ''}</div><div class="attn">${ns.map(n => noteRow(n, seen)).join('') || `<div class="empty">${T('कोई सूचना नहीं','No notifications')}</div>`}</div></section>`
  : `<section class="card">${alertRows(A)}</section>`}`; };

/* ================= LOGIN / SIGN-UP ================= */
let authTab = 'login', authErr = '';
function authHTML(){
  const company = S.settings.company || T('आपकी कंपनी','your company'), first = realMembers().filter(m => !m.demo).length === 0 && !S.members.some(m => !m.demo);
  const brand = `<div class="auth-brand"><div class="row" style="gap:12px"><span class="sb-logo" style="width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,.18)">${I('ship', 24)}</span><div><b style="font-size:20px">${T('कार्गो मुनीम','Cargo Munim')}</b><div style="opacity:.8;font-size:13px">Pro · ${T('आयात-निर्यात','Import / Export')}</div></div></div>
    <h2>${T('पूरी टीम का काम एक जगह','Your whole team’s work, in one place')}</h2>
    <ul>${[['clip', T('रोज़ का काम दो, बोर्ड पर देखो','Assign daily work and track it on a board')], ['msg', T('कमेंट करो, साथी को @टैग करो','Comment and @mention teammates')], ['ship', T('काम को शिपमेंट और बिल से जोड़ो','Link work to shipments and invoices')], ['shield', T('हर सदस्य को सही पहुँच','The right access for every member')]].map(([ic, l]) => `<li><span>${I(ic, 16)}</span>${l}</li>`).join('')}</ul>
    <small>${mode === 'cloud' ? T('आपके Claude खाते से सुरक्षित लॉगिन','Secure sign-in with your Claude account') : T('ये डेटा इसी कंप्यूटर में रहता है','Data stays on this computer')}</small></div>`;
  let form = '';
  if (mode === 'cloud'){
    if (!CU){
      const nm = me?.name || '';
      form = `<h1>${T('टीम में शामिल हो','Join the team')}</h1><p class="muted">${esc(company)} · ${T('पहली बार? अपनी जानकारी भरो।','First time here? Tell the team who you are.')}</p>
      <form class="form" id="joinF"><label>${T('पूरा नाम','Full name')}<input id="j_name" required value="${esc(nm)}" autocomplete="name"></label>
        <div class="two"><label>${T('पद','Job title')}<input id="j_title" placeholder="${T('जैसे: डॉक्यूमेंटेशन','e.g. Documentation')}"></label><label>${T('विभाग','Department')}<select id="j_dept">${DEPTS.map(([k]) => `<option value="${k}">${deptNm(k)}</option>`).join('')}</select></label></div>
        <label>${T('फ़ोन (ज़रूरी नहीं)','Phone (optional)')}<input id="j_phone" type="tel" autocomplete="tel"></label>
        <button class="btn pri lg wide" type="submit">${T('खाता बनाओ','Create my account')} ${I('chev-r', 16)}</button></form>
      <p class="muted" style="font-size:12.5px">${T('एडमिन की मंज़ूरी के बाद आप काम देख पाओगे।','An admin approves new members before they can see the work.')}</p>`;
    } else if (CU.status === 'invited'){
      form = `<h1>${T('आपको बुलाया गया है','You’re invited')}</h1><p class="muted">${esc(company)} ${T('की टीम में आपका स्वागत है।','has added you to the team.')}</p>
      <form class="form" id="joinF"><label>${T('पूरा नाम','Full name')}<input id="j_name" required value="${esc(CU.name || me?.name || '')}"></label><div class="two"><label>${T('पद','Job title')}<input id="j_title" value="${esc(CU.title || '')}"></label><label>${T('फ़ोन','Phone')}<input id="j_phone" type="tel"></label></div>
      <button class="btn pri lg wide" type="submit">${T('टीम में आओ','Join the team')} ${I('chev-r', 16)}</button></form>`;
    } else if (CU.status === 'pending'){
      form = `<span class="stat-ic amber" style="width:56px;height:56px">${I('clock', 26)}</span><h1>${T('मंज़ूरी का इंतज़ार','Waiting for approval')}</h1><p class="muted">${T('आपकी अर्ज़ी एडमिन को भेज दी है। मंज़ूरी मिलते ही ये पेज अपने आप खुल जाएगा।','Your request was sent to an admin. This page opens by itself as soon as you are approved.')}</p>`;
    } else {
      form = `<span class="stat-ic red" style="width:56px;height:56px">${I('lock', 26)}</span><h1>${T('पहुँच नहीं है','No access')}</h1><p class="muted">${T('आपको इस टीम से हटा दिया गया है। एडमिन से बात करें।','You were removed from this team. Please contact an admin.')}</p>`;
    }
  } else if (CU && CU.status === 'pending'){
    form = `<span class="stat-ic amber" style="width:56px;height:56px">${I('clock', 26)}</span><h1>${T('मंज़ूरी का इंतज़ार','Waiting for approval')}</h1><p class="muted">${T('खाता बन गया। एडमिन के मंज़ूर करने के बाद लॉगिन करो।','Your account was created. Sign in again after an admin approves it.')}</p><button class="btn wide" data-act="logout">${T('वापस','Back to sign in')}</button>`;
  } else if (first){
    form = `<h1>${T('शुरू करें','Get started')}</h1><p class="muted">${T('पहला खाता एडमिन का होगा — बाकी सदस्य आप जोड़ेंगे।','The first account becomes the admin — you add everyone else.')}</p>
      <form class="form" id="signupF"><label>${T('कंपनी का नाम','Company name')}<input id="su_co" value="${esc(S.settings.company || '')}"></label><label>${T('पूरा नाम','Full name')}<input id="su_name" required autocomplete="name"></label>
        <label>${T('ईमेल','Email')}<input id="su_email" type="email" required autocomplete="email"></label><label>${T('पासवर्ड','Password')}<input id="su_pw" type="password" required minlength="4" autocomplete="new-password"></label>
        ${authErr ? `<div class="auth-err">${esc(authErr)}</div>` : ''}<button class="btn pri lg wide" type="submit">${T('एडमिन खाता बनाओ','Create admin account')}</button></form>`;
  } else {
    form = `<div class="tabs" style="align-self:stretch"><button class="${authTab === 'login' ? 'on' : ''}" data-act="auth-tab" data-v="login" style="flex:1">${T('लॉगिन','Sign in')}</button><button class="${authTab === 'signup' ? 'on' : ''}" data-act="auth-tab" data-v="signup" style="flex:1">${T('नया खाता','Create account')}</button></div>
    ${authTab === 'login' ? `<h1>${T('वापसी पर स्वागत','Welcome back')}</h1><p class="muted">${esc(company)}</p>
      <form class="form" id="loginF"><label>${T('ईमेल','Email')}<input id="li_email" type="email" required autocomplete="username"></label><label>${T('पासवर्ड','Password')}<input id="li_pw" type="password" required autocomplete="current-password"></label>
        ${authErr ? `<div class="auth-err">${esc(authErr)}</div>` : ''}<button class="btn pri lg wide" type="submit">${T('लॉगिन करो','Sign in')} ${I('chev-r', 16)}</button></form>
      ${S.members.some(m => m.demo) ? `<div class="note info" style="font-size:12.5px">${I('alert', 16)}<span>${T('नमूना खाता','Demo account')}: <b>admin@demo.local</b> / <b>demo123</b></span></div>` : ''}`
    : `<h1>${T('नया खाता बनाओ','Create your account')}</h1><p class="muted">${T('एडमिन की मंज़ूरी के बाद लॉगिन कर पाओगे।','You can sign in once an admin approves you.')}</p>
      <form class="form" id="signupF"><label>${T('पूरा नाम','Full name')}<input id="su_name" required autocomplete="name"></label><div class="two"><label>${T('ईमेल','Email')}<input id="su_email" type="email" required autocomplete="email"></label><label>${T('पासवर्ड','Password')}<input id="su_pw" type="password" required minlength="4" autocomplete="new-password"></label></div>
        <div class="two"><label>${T('पद','Job title')}<input id="su_title"></label><label>${T('विभाग','Department')}<select id="su_dept">${DEPTS.map(([k]) => `<option value="${k}">${deptNm(k)}</option>`).join('')}</select></label></div>
        ${authErr ? `<div class="auth-err">${esc(authErr)}</div>` : ''}<button class="btn pri lg wide" type="submit">${T('खाता बनाओ','Create account')}</button></form>`}`;
  }
  return `<div class="auth">${brand}<div class="auth-form"><div class="auth-card">${form}
    <div class="row auth-foot"><button class="btn sm ghost" data-act="lang">${I('globe', 14)} ${hi() ? 'English' : 'हिंदी'}</button><button class="btn sm ghost" data-act="voice">${I(P.voice ? 'vol' : 'mute', 14)}</button></div></div></div></div>`;
}
function renderAuth(){
  const root = document.getElementById('lockRoot'), vals = {};
  root.querySelectorAll('input,select').forEach(x => { if (x.id) vals[x.id] = x.value; });
  const f = document.activeElement?.id;
  root.innerHTML = authHTML();
  for (const k in vals){ const x = document.getElementById(k); if (x && !x.value) x.value = vals[k]; }
  if (f) document.getElementById(f)?.focus();
}

/* ================= TEAM ACTIONS ================= */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  const keepArm = /^(t-del|c-del|m-remove)$/.test(a), wasArmed = armed;
  const done = () => { if (!keepArm) {} render(); };
  switch (a){
    case 'open-task': sheet = {k: 'task', id, tab: 'comments'}; break;
    case 't-new': { const lk = el.dataset.lk || (sheet && ['ship','inv','party','item'].includes(sheet.k) && el.dataset.lid ? null : null);
      sheet = {k: 'tnew', status: el.dataset.status || 'todo', assignee: el.dataset.assignee || (el.dataset.status ? CU?.id : '') || '', lk: el.dataset.lk || '', lid: el.dataset.lid || '', type: 'task', due: el.dataset.assignee && el.dataset.assignee !== CU?.id ? today() : ''};
      if (sheet.lk === 'inv'){ sheet.lk = 'txn'; } setTimeout(() => document.getElementById('tn_title')?.focus(), 40); break; }
    case 'tn-type': sheet.type = el.dataset.v; renderSheet(); return;
    case 't-tab': sheet.tab = el.dataset.v; break;
    case 't-desc-edit': sheet.editDesc = true; break;
    case 't-desc-cancel': sheet.editDesc = false; break;
    case 't-me': { const t = task(id); updateTask(t, {assignee: CU.id}); break; }
    case 't-flag': { const t = task(id); updateTask(t, {flag: !t.flag}); break; }
    case 't-watch': { const t = task(id), w = new Set(t.watchers || []); w.has(CU.id) ? w.delete(CU.id) : w.add(CU.id); updateTask(t, {watchers: [...w]}); toast(w.has(CU.id) ? T('अब आपको सूचना मिलेगी','You are watching this item') : T('सूचना बंद','Stopped watching')); break; }
    case 't-del': if (wasArmed === 'del-task'){ const t = task(id); remove('tasks', id); for (const c of S.comments.filter(c => c.task === id)) remove('comments', c.id); logIt('🗑️', `${T('काम मिटाया','Deleted')} ${t?.key}`); sheet = null; armed = null; } else armed = 'del-task'; break;
    case 't-ck': { const t = task(sheet.id), ck = (t.checklist || []).map((c, k) => k === +el.dataset.k ? {...c, done: !c.done} : c); updateTask(t, {checklist: ck}); break; }
    case 't-ck-del': { const t = task(sheet.id), ck = (t.checklist || []).filter((c, k) => k !== +el.dataset.k); updateTask(t, {checklist: ck}); break; }
    case 't-lbl-del': { const t = task(sheet.id); updateTask(t, {labels: (t.labels || []).filter(l => l !== el.dataset.v)}); break; }
    case 'c-mention': { const ta = document.getElementById('c_text'); if (ta){ const add = (ta.value && !/\s$/.test(ta.value) ? ' ' : '') + '@' + el.dataset.v + ' '; ta.value += add; ta.focus(); } return; }
    case 'c-mic': startListen(txt => { const ta = document.getElementById('c_text'); if (ta && txt){ ta.value = (ta.value + ' ' + txt).trim(); } }); return;
    case 'c-edit': sheet.editC = id; sheet.tab = 'comments'; renderSheet(); setTimeout(() => document.getElementById('c_text')?.focus(), 20); return;
    case 'c-cancel': sheet.editC = null; renderSheet(); return;
    case 'c-del': if (wasArmed === 'dc-' + id){ remove('comments', id); armed = null; } else armed = 'dc-' + id; break;
    case 'tf-who': { const v = el.dataset.v; tf.who = tf.who.includes(v) ? tf.who.filter(x => x !== v) : [...tf.who, v]; break; }
    case 'tf-mine': tf.mine = !tf.mine; break;
    case 'tf-clear': tf = {...tf, q: '', who: [], mine: false, type: '', pri: ''}; break;
    case 'it-tab': issuesTab = el.dataset.v; ts('issues').page = 1; break;
    case 'my-tab': myTab = el.dataset.v; view = 'mywork'; break;
    case 'team-tab': teamTab = el.dataset.v; break;
    case 'notes-read': setSeen(); break;
    case 'n-tab': sheet.tab = el.dataset.v; break;
    case 'sp-new': sheet = {k: 'sprint'}; break;
    case 'sp-edit': sheet = {k: 'sprint', id}; break;
    case 'sp-start': { const g = sprint(id); if (activeSprint()) break; put('sprints', {...g, state: 'active', start: g.start || today()}); logIt('🏁', `${T('स्प्रिंट शुरू','Sprint started')}: ${g.name}`); toast(T('स्प्रिंट शुरू हुआ','Sprint started')); break; }
    case 'sp-complete': { const g = sprint(id), open = S.tasks.filter(t => t.sprint === id && t.status !== 'done'), nx = S.sprints.find(s => s.state === 'future');
      for (const t of open) updateTask(t, {sprint: nx ? nx.id : null}); put('sprints', {...g, state: 'closed', closedAt: nowISO()});
      logIt('🏁', `${T('स्प्रिंट पूरा','Sprint completed')}: ${g.name}`); toast(`${T('स्प्रिंट पूरा','Sprint completed')} · ${open.length} ${T('काम आगे गए','items moved on')}`); break; }
    case 'm-add': sheet = {k: 'madd', q: '', hits: [], tmp: Math.random().toString(36).slice(2, 8)}; if (mode === 'cloud' && userCap) userCap.search('').then(h => { if (sheet?.k === 'madd' && !sheet.q){ sheet.hits = h.slice(0, 20); renderSheet(); } }).catch(() => {}); break;
    case 'm-invite': { put('members', {id, name: el.dataset.name || T('नया सदस्य','New member'), email: el.dataset.email || '', role: 'member', erp: 'worker', status: 'invited', color: hue(id), joined: nowISO(), dept: 'ops'}); logIt('👥', `${T('सदस्य जोड़ा','Member added')}: ${el.dataset.name}`); toast(T('जोड़ दिया — अब उन्हें ये पेज शेयर करें','Added — now share this page with them')); break; }
    case 'm-edit': sheet = {k: 'medit', id}; break;
    case 'm-approve': { const m = member(id); put('members', {...m, status: 'active', approvedBy: CU.id}); logIt('✅', `${T('सदस्य मंज़ूर','Member approved')}: ${m.name}`); toast(T('मंज़ूर कर दिया','Approved')); break; }
    case 'm-reject': { const m = member(id); remove('members', id); logIt('🚫', `${T('अर्ज़ी मना','Request declined')}: ${m?.name}`); break; }
    case 'm-remove': if (wasArmed === 'm-remove'){ const m = member(id); put('members', {...m, status: 'removed'}); for (const t of S.tasks.filter(t => t.assignee === id && t.status !== 'done')) updateTask(t, {assignee: null}); logIt('👥', `${T('टीम से हटाया','Removed from team')}: ${m.name}`); sheet = null; armed = null; } else armed = 'm-remove'; break;
    case 'account': sheet = {k: 'account'}; break;
    case 'logout': P.mid = null; savePrefs(); sheet = null; authErr = ''; authTab = 'login'; view = 'home'; break;
    case 'auth-tab': authTab = el.dataset.v; authErr = ''; break;
    default: return;
  }
  if (!keepArm && !/^dc-|del-task|m-remove/.test(armed || '')) {}
  done();
});
document.addEventListener('change', e => {
  const tfld = e.target.dataset?.tf;
  if (tfld && sheet?.k === 'task'){ const t = task(sheet.id); if (!t) return; let v = e.target.value;
    if (tfld === 'points') v = Math.max(0, +v || 0); if (['assignee','sprint','due'].includes(tfld)) v = v || null; if (tfld === 'title'){ v = v.trim(); if (!v) return; }
    if (t[tfld] !== v){ updateTask(t, {[tfld]: v}); if (tfld === 'assignee' && v && v !== CU?.id) toast(`${member(v)?.name} ${T('को दे दिया','is now assigned')}`); render(); } return; }
  const mv = e.target.dataset?.tmove; if (mv){ const t = task(mv); updateTask(t, {sprint: e.target.value || null}); render(); return; }
  if (e.target.id === 'tf_type'){ tf.type = e.target.value; render(); } if (e.target.id === 'tf_pri'){ tf.pri = e.target.value; render(); } if (e.target.id === 'tf_scope'){ tf.scope = e.target.value; render(); }
  if (e.target.id === 'tn_lk'){ sheet.lk = e.target.value; sheet.lid = ''; renderSheet(); }
});
let msTimer = null;
document.addEventListener('input', e => {
  if (e.target.id === 'tf_q'){ tf.q = e.target.value; render(); }
  if (e.target.id === 'ms_q' && sheet?.k === 'madd' && userCap){ sheet.q = e.target.value; sheet.searching = true; clearTimeout(msTimer); msTimer = setTimeout(() => userCap.search(sheet.q).then(h => { if (sheet?.k === 'madd'){ sheet.hits = h.slice(0, 20); sheet.searching = false; renderSheet(); } }).catch(() => { sheet.searching = false; }), 250); }
});
document.addEventListener('submit', e => {
  const f = e.target.id, v = id => document.getElementById(id)?.value?.trim() ?? '';
  const ok = msg => { e.preventDefault(); if (msg) toast(msg); render(); };
  if (f === 'tnewF'){ e.preventDefault(); const title = v('tn_title'); if (!title) return;
    const lk = v('tn_lk'), lid = v('tn_lid');
    const t = createTask({title, desc: document.getElementById('tn_desc').value, type: sheet.type || 'task', assignee: v('tn_assignee') || null, priority: v('tn_pri'), status: v('tn_status'), due: v('tn_due') || null, sprint: v('tn_sprint') || null, points: v('tn_points'), labels: v('tn_labels').split(',').map(s => s.trim()).filter(Boolean), link: lk && lid ? {k: lk, id: lid} : null});
    if (t.assignee && t.assignee !== CU?.id) put('tlog', {id: uid(), task: t.id, at: nowISO(), by: CU?.id, field: 'assignee', from: null, to: t.assignee});
    speak(T('काम बन गया','Work item created') + ' ' + t.key);
    if (document.getElementById('tn_more')?.checked){ toast(`${t.key} ${T('बन गया','created')}`); renderSheet(); const x = document.getElementById('tn_title'); if (x){ x.value = ''; x.focus(); } document.getElementById('tn_desc').value = ''; render(); return; }
    sheet = {k: 'task', id: t.id, tab: 'comments'}; return ok(`${t.key} ${T('बन गया','created')}`); }
  if (f === 'cmtF'){ e.preventDefault(); const text = document.getElementById('c_text').value.trim(); if (!text) return;
    const mentions = S.members.filter(m => text.includes('@' + m.name)).map(m => m.id);
    if (sheet.editC){ const c = S.comments.find(x => x.id === sheet.editC); put('comments', {...c, text, mentions, edited: true}); sheet.editC = null; }
    else { put('comments', {id: uid(), task: sheet.id, by: CU.id, text, mentions, at: nowISO()}); const t = task(sheet.id); if (!(t.watchers || []).includes(CU.id)) updateTask(t, {watchers: [...(t.watchers || []), CU.id]}); }
    document.getElementById('c_text').value = ''; return ok(''); }
  if (f === 'descF'){ e.preventDefault(); const t = task(sheet.id); updateTask(t, {desc: document.getElementById('t_desc').value}); sheet.editDesc = false; return ok(T('सेव हो गया','Saved')); }
  if (f === 'ckF'){ e.preventDefault(); const txt = v('ck_text'); if (!txt) return; const t = task(sheet.id); updateTask(t, {checklist: [...(t.checklist || []), {text: txt, done: false}]}); renderSheet(); document.getElementById('ck_text')?.focus(); return; }
  if (f === 'lblF'){ e.preventDefault(); const txt = v('lbl_text').toLowerCase(); if (!txt) return; const t = task(sheet.id); if (!(t.labels || []).includes(txt)) updateTask(t, {labels: [...(t.labels || []), txt]}); return ok(''); }
  if (f === 'sprintF'){ e.preventDefault(); const g = sheet.id ? sprint(sheet.id) : {id: uid(), state: 'future'}; put('sprints', {...g, name: v('sp_name'), goal: v('sp_goal'), start: v('sp_start'), end: v('sp_end')}); sheet = null; return ok(T('स्प्रिंट सेव हुआ','Sprint saved')); }
  if (f === 'maddF'){ e.preventDefault(); const email = v('ma_email').toLowerCase(); if (S.members.some(m => (m.email || '').toLowerCase() === email && m.status !== 'removed')){ toast(T('ये ईमेल पहले से है','This email already exists')); return; }
    const id = uid(); put('members', {id, name: v('ma_name'), email, pw: hashPw(email, v('ma_pw')), title: v('ma_title'), dept: v('ma_dept'), role: v('ma_role'), erp: v('ma_erp'), status: 'active', color: hue(id), joined: nowISO()});
    logIt('👥', `${T('सदस्य जोड़ा','Member added')}: ${v('ma_name')}`); sheet = null; return ok(T('सदस्य बन गया — ईमेल और पासवर्ड उन्हें बता दो','Member created — share the email and password with them')); }
  if (f === 'meditF'){ e.preventDefault(); const m = member(sheet.id), n = {...m, name: v('me_name'), title: v('me_title'), dept: v('me_dept')};
    if (m.id !== CU.id){ n.role = v('me_role'); n.erp = v('me_erp'); } if (mode === 'local' && v('me_pw')) n.pw = hashPw(m.email, v('me_pw'));
    put('members', n); logIt('👥', `${T('सदस्य बदला','Member updated')}: ${n.name}`); sheet = null; return ok(T('सेव हो गया','Saved')); }
  if (f === 'profF'){ e.preventDefault(); const n = {...CU, name: v('pf_name') || CU.name, title: v('pf_title'), phone: v('pf_phone')}; if (mode === 'local' && v('pf_pw')) n.pw = hashPw(CU.email, v('pf_pw')); put('members', n); sheet = null; return ok(T('सेव हो गया','Saved')); }
  if (f === 'joinF'){ e.preventDefault(); const owner = !!window.__isOwner, anyAdmin = S.members.some(m => !m.demo && m.role === 'admin' && m.status === 'active');
    const base = CU && CU.status === 'invited' ? CU : {id: me.id, role: 'member', erp: 'worker', color: hue(me.id), joined: nowISO(), dept: v('j_dept') || 'ops'};
    const n = {...base, name: v('j_name') || me?.name || 'Member', title: v('j_title'), phone: v('j_phone'), status: base.status === 'invited' || owner || !anyAdmin ? 'active' : 'pending'};
    if (owner || !anyAdmin){ n.role = 'admin'; n.erp = 'owner'; }
    put('members', n); logIt('👥', `${n.name} ${n.status === 'active' ? T('टीम में आए','joined the team') : T('ने जुड़ने की अर्ज़ी दी','asked to join')}`); return ok(''); }
  if (f === 'loginF'){ e.preventDefault(); const email = v('li_email').toLowerCase(), m = S.members.find(x => (x.email || '').toLowerCase() === email && x.status !== 'removed');
    if (!m || m.pw !== hashPw(email, document.getElementById('li_pw').value)){ authErr = T('ईमेल या पासवर्ड गलत है','Wrong email or password'); renderAuth(); return; }
    if (m.status !== 'active'){ authErr = T('आपका खाता अभी मंज़ूर नहीं हुआ','Your account is not approved yet'); renderAuth(); return; }
    P.mid = m.id; savePrefs(); authErr = ''; view = 'mywork'; speak(T('स्वागत है','Welcome') + ' ' + m.name); return ok(''); }
  if (f === 'signupF'){ e.preventDefault(); const email = v('su_email').toLowerCase(), pw = document.getElementById('su_pw').value;
    if (S.members.some(m => (m.email || '').toLowerCase() === email && m.status !== 'removed')){ authErr = T('ये ईमेल पहले से है — लॉगिन करो','This email already has an account — sign in'); renderAuth(); return; }
    const first = !S.members.some(m => !m.demo), id = uid();
    if (first && v('su_co')){ S.settings.company = v('su_co'); putSettings(); }
    put('members', {id, name: v('su_name'), email, pw: hashPw(email, pw), title: v('su_title'), dept: v('su_dept') || 'mgmt', role: first ? 'admin' : 'member', erp: first ? 'owner' : 'worker', status: first ? 'active' : 'pending', color: hue(id), joined: nowISO()});
    P.mid = id; savePrefs(); authErr = ''; if (first) view = 'home'; logIt('👥', `${v('su_name')} ${first ? T('ने खाता बनाया (एडमिन)','created the admin account') : T('ने जुड़ने की अर्ज़ी दी','asked to join')}`); return ok(''); }
});
/* drag & drop: board columns (status) and daily plan (person) */
let dragId = null;
document.addEventListener('dragstart', e => { const c = e.target.closest?.('[data-tid]'); if (!c) return; dragId = c.dataset.tid; e.dataTransfer.effectAllowed = 'move'; try{ e.dataTransfer.setData('text/plain', dragId); }catch(x){} c.classList.add('dragging'); });
document.addEventListener('dragend', () => { dragId = null; document.querySelectorAll('.dragging,.over').forEach(x => x.classList.remove('dragging', 'over')); });
document.addEventListener('dragover', e => { const z = e.target.closest?.('[data-drop],[data-dropm]'); if (!z || !dragId) return; e.preventDefault(); document.querySelectorAll('.over').forEach(x => x !== z && x.classList.remove('over')); z.classList.add('over'); });
document.addEventListener('drop', e => { const z = e.target.closest?.('[data-drop],[data-dropm]'); if (!z || !dragId) return; e.preventDefault(); const t = task(dragId); dragId = null; if (!t) return;
  if (z.dataset.drop && t.status !== z.dataset.drop){ updateTask(t, {status: z.dataset.drop}); speak(tstNm(z.dataset.drop)); }
  if (z.dataset.dropm){ updateTask(t, {assignee: z.dataset.dropm, due: t.due && t.due <= today() ? t.due : today()}); toast(`${t.key} → ${member(z.dataset.dropm)?.name}`); }
  render(); });

/* ================= SAMPLE TEAM DATA ================= */
function seedTeam(D){
  const at = (d, h = 10) => D(d) + `T${pad2(h)}:15:00.000Z`;
  const mk = (id, name, email, title, dept, role, erp, h) => ({id, name, email, pw: hashPw(email, 'demo123'), title, dept, role, erp, status: 'active', color: h, joined: at(-90), demo: true});
  const members = [mk('m1', 'Anish Shaikh', 'admin@demo.local', 'Director', 'mgmt', 'admin', 'owner', 220), mk('m2', 'Priya Nair', 'priya@demo.local', 'Accounts Manager', 'accounts', 'manager', 'munim', 330),
    mk('m3', 'Ravi Patil', 'ravi@demo.local', 'Godown In-charge', 'godown', 'member', 'worker', 30), mk('m4', 'Salma Khan', 'salma@demo.local', 'Documentation Executive', 'docs', 'member', 'worker', 160), mk('m5', 'Imran Qureshi', 'imran@demo.local', 'Logistics Coordinator', 'ops', 'member', 'worker', 270),
    {id: 'm6', name: 'Neha Verma', email: 'neha@demo.local', pw: hashPw('neha@demo.local', 'demo123'), title: 'Sales Executive', dept: 'sales', role: 'member', erp: 'worker', status: 'pending', color: 200, joined: at(-1), demo: true}];
  const sprints = [{id: 'sp12', name: 'Sprint 12', goal: 'Close November exports', start: D(-28), end: D(-15), state: 'closed'}, {id: 'sp13', name: 'Sprint 13', goal: 'December dispatches on time + collect overdue payments', start: D(-7), end: D(6), state: 'active'}, {id: 'sp14', name: 'Sprint 14', goal: 'Year-end stock count & GST', start: D(7), end: D(20), state: 'future'}];
  let n = 0; const tk = (title, o) => ({id: 'tk' + (++n), key: 'CM-' + (100 + n), title, desc: '', type: 'task', status: 'todo', priority: 'medium', assignee: null, reporter: 'm1', due: null, sprint: 'sp13', points: 2, labels: [], link: null, flag: false, checklist: [], watchers: ['m1'], createdAt: at(-8), updatedAt: at(-1), order: n, ...o});
  const tasks = [
    tk('Prepare Bill of Lading draft for Al Noor shipment', {assignee: 'm4', status: 'progress', priority: 'high', due: D(0), link: {k: 'ship', id: 's1'}, labels: ['docs'], points: 3, desc: 'Get the draft B/L from the shipping line, check consignee name and HS codes, and share with Al Noor for approval.', checklist: [{text: 'Request draft from Maersk', done: true}, {text: 'Check consignee & notify party', done: true}, {text: 'Send to buyer for approval', done: false}]}),
    tk('Follow up overdue payment INV-2026-0004', {assignee: 'm2', status: 'todo', priority: 'highest', due: D(-2), link: {k: 'txn', id: 't4'}, type: 'followup', labels: ['payment'], points: 1, desc: 'Gulf Star Oman is 45 days late. Call and send a WhatsApp reminder with the bank details.'}),
    tk('Customs clearance for Shenzhen machine parts', {assignee: 'm5', status: 'review', priority: 'high', due: D(1), link: {k: 'ship', id: 's5'}, labels: ['customs'], points: 5, checklist: [{text: 'File Bill of Entry', done: true}, {text: 'Pay duty', done: true}, {text: 'Arrange truck from port', done: false}]}),
    tk('Reorder Chai Patti — 1,000 kg', {assignee: 'm3', status: 'todo', priority: 'high', due: D(2), link: {k: 'item', id: 'i4'}, labels: ['stock'], points: 2}),
    tk('Vietnam cashew container delayed — chase shipping line', {assignee: 'm5', status: 'progress', priority: 'highest', due: D(-1), link: {k: 'ship', id: 's6'}, type: 'bug', flag: true, labels: ['delay'], points: 3, desc: 'Wan Hai says vessel missed the Colombo connection. Get the new ETA in writing.'}),
    tk('Phytosanitary certificate for Hamburg shipment', {assignee: 'm4', status: 'done', priority: 'medium', due: D(-3), link: {k: 'ship', id: 's2'}, labels: ['docs'], points: 2, doneAt: at(-3)}),
    tk('Book 20ft container for Sunrise Imports', {assignee: 'm5', status: 'todo', priority: 'high', due: D(3), link: {k: 'ship', id: 's3'}, points: 3}),
    tk('Marine insurance for EX-2026-0005', {assignee: 'm2', status: 'todo', priority: 'medium', due: D(4), link: {k: 'ship', id: 's3'}, labels: ['docs'], points: 1}),
    tk('Reconcile November bank statement', {assignee: 'm2', status: 'progress', priority: 'medium', due: D(2), labels: ['accounts'], points: 3}),
    tk('Damaged Chai Patti bags — count and photo', {assignee: 'm3', status: 'done', priority: 'low', due: D(-6), link: {k: 'item', id: 'i4'}, type: 'bug', points: 1, doneAt: at(-5)}),
    tk('Send Basmati samples to new Dubai buyer', {assignee: null, status: 'todo', priority: 'medium', due: D(5), labels: ['sales'], type: 'story', points: 2}),
    tk('Call Kerala Spice Farms about payment schedule', {assignee: 'm1', status: 'todo', priority: 'medium', due: D(0), link: {k: 'party', id: 'p5'}, type: 'followup', points: 1}),
    tk('Quality check Basmati lot before packing', {assignee: 'm3', status: 'review', priority: 'high', due: D(0), link: {k: 'item', id: 'i1'}, points: 2}),
    tk('Year-end physical stock count', {assignee: 'm3', status: 'todo', priority: 'medium', sprint: 'sp14', due: D(14), labels: ['stock'], type: 'story', points: 8}),
    tk('Prepare GST return for December', {assignee: 'm2', status: 'todo', priority: 'high', sprint: 'sp14', due: D(18), labels: ['accounts'], points: 5}),
    tk('Update USD/EUR rates in Settings every Monday', {assignee: null, status: 'todo', priority: 'low', sprint: null, labels: ['accounts'], points: 1}),
    tk('Certificate of Origin for Dhaka Textiles', {assignee: 'm4', status: 'done', priority: 'medium', sprint: 'sp12', due: D(-30), link: {k: 'ship', id: 's4'}, labels: ['docs'], points: 2, doneAt: at(-31)}),
  ];
  const cm = (id, task, by, d, text, mentions = []) => ({id, task, by, at: at(d, 11), text, mentions});
  const comments = [cm('c1', 'tk1', 'm4', -1, 'Draft received from Maersk. Consignee name spelling is wrong — asked them to correct.'), cm('c2', 'tk1', 'm1', 0, '@Salma Khan please share the corrected draft with Al Noor before 4 pm.', ['m4']),
    cm('c3', 'tk2', 'm2', -1, 'Called twice, no answer. Sent WhatsApp with invoice copy.'), cm('c4', 'tk2', 'm1', 0, '@Priya Nair escalate to their finance head if no reply by tomorrow.', ['m2']),
    cm('c5', 'tk5', 'm5', 0, 'New ETA from Wan Hai: 3 more days. Waiting for written confirmation.'), cm('c6', 'tk3', 'm5', -1, 'Duty paid. @Anish Shaikh please approve the transport bill.', ['m1']), cm('c7', 'tk13', 'm3', 0, 'Moisture is fine, 2 bags have broken grains — kept aside.')];
  const tlog = [{id: 'h1', task: 'tk1', at: at(-2), by: 'm1', field: 'assignee', from: null, to: 'm4'}, {id: 'h2', task: 'tk1', at: at(-1, 9), by: 'm4', field: 'status', from: 'todo', to: 'progress'},
    {id: 'h3', task: 'tk3', at: at(-1, 15), by: 'm5', field: 'status', from: 'progress', to: 'review'}, {id: 'h4', task: 'tk5', at: at(0, 9), by: 'm5', field: 'flag', from: false, to: true}, {id: 'h5', task: 'tk12', at: at(-1, 12), by: 'm2', field: 'assignee', from: null, to: 'm1'}];
  return {members, sprints, tasks, comments, tlog};
}
