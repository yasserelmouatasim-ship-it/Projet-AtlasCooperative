/* ---------- DROPDOWNS ---------- */
function toggleDrop(id){
  const el=document.getElementById(id);
  const wasOpen=el.classList.contains('open');
  closeAllDrops();
  if(!wasOpen) el.classList.add('open');
}
function closeAllDrops(){document.querySelectorAll('.dropdown-panel').forEach(d=>d.classList.remove('open'));}
document.addEventListener('click',(e)=>{
  if(!e.target.closest('.topbar-right') && !e.target.closest('#search-results') && !e.target.closest('#global-search')) closeAllDrops();
});
function renderNotifDrop(){
  const el=document.getElementById('notif-drop');
  const unread=DB.notifications.filter(n=>!n.read).length;
  el.innerHTML = `<div style="padding:10px 10px 6px;display:flex;align-items:center;justify-content:space-between;">
      <span style="font-weight:700;font-size:13px;">Notifications ${unread?`<span class="pill red" style="margin-left:4px;">${unread}</span>`:''}</span>
      <button class="btn-ghost" style="border:none;background:none;color:var(--forest-800);font-size:11.5px;font-weight:700;padding:0;" onclick="markAllNotifRead(event)">Tout marquer comme lu</button>
    </div>` +
    DB.notifications.map((n,idx)=>`<div class="notif-item" style="cursor:pointer;${n.read?'opacity:0.55;':''}" onclick="markNotifRead(${idx})">
      <div class="notif-dot" style="background:var(--${n.type==='red'?'tomato-600':n.type==='amber'?'amber-600':n.type==='green'?'moss-500':'forest-600'})"></div>
      <div style="flex:1;"><div class="t">${n.t}</div><div class="d">${n.d}</div></div>
      ${!n.read?'<span class="notif-dot" style="background:var(--tomato-600);margin-top:2px;" title="Non lu"></span>':''}
    </div>`).join('');
  updateNotifBadge();
}
function updateNotifBadge(){
  const dot=document.getElementById('notif-dot');
  const hasUnread = DB.notifications.some(n=>!n.read);
  if(dot) dot.style.display = hasUnread ? 'block':'none';
}
function markNotifRead(idx){ const n=DB.notifications[idx]; n.read=true; if(n.k) READ_ALERTS.add(n.k); renderNotifDrop(); }
function markAllNotifRead(e){ if(e) e.stopPropagation(); DB.notifications.forEach(n=>{n.read=true;if(n.k)READ_ALERTS.add(n.k);}); renderNotifDrop(); toast('Toutes les notifications ont été marquées comme lues.'); }
function pushNotification(t,d,type){
  DB.notifications.unshift({t,d,type:type||'blue',read:false});
  renderNotifDrop();
  const bell=document.getElementById('notif-bell-btn');
  if(bell){ bell.classList.remove('bell-shake'); void bell.offsetWidth; bell.classList.add('bell-shake'); }
  SoundFX.notify();
}
