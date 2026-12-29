/* ---- Entrée dans l'application : uniquement après authentification validée ---- */
function enterApp(user){
  if(!user || !ROLES[user.role]) return;                             // rôle inconnu → refus
  state.authed=true; state.user=user; state.role=user.role; state.page='dashboard';
  document.documentElement.classList.remove('auth-pending');
  document.getElementById('login-screen').style.display='none';
  document.getElementById('app').style.display='block';
  const r=ROLES[state.role];
  document.getElementById('topbar-name').textContent = user.name;
  document.getElementById('topbar-role').textContent = r.label;
  document.getElementById('topbar-avatar').textContent = user.name.split(' ').map(w=>w[0]).slice(0,2).join('');
  buildSidebar();
  buildPages();
  refreshAlerts();
  applyLanguage();
  navigate('dashboard');
  if(window.innerWidth<980) document.getElementById('burger').style.display='flex';
  startSessionWatch();
}

/* ---- Nettoyage complet à la déconnexion : plus aucune donnée dans le DOM ---- */
function wipeApp(){
  state.authed=false; state.user=null; state.role=null; state.page='dashboard';
  stopSessionWatch();
  if(typeof chartsInit==='object') Object.keys(chartsInit).forEach(k=>{ try{ chartsInit[k].destroy(); }catch(e){} delete chartsInit[k]; });
  ['pages','sidebar','print-area','notif-drop','search-results'].forEach(id=>{ const el=document.getElementById(id); if(el) el.innerHTML=''; });
  const gs=document.getElementById('global-search'); if(gs) gs.value='';
  closeModal(); closeAllDrops();
  document.getElementById('app').style.display='none';
  document.getElementById('login-screen').style.display='flex';
  const pass=document.getElementById('login-pass'); pass.value='';
  if(pass.type!=='password'){ pass.type='password'; document.getElementById('pw-toggle').setAttribute('aria-pressed','false'); document.getElementById('pw-eye').innerHTML='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'; }
}
async function logout(reason){
  const wasAuthed = state.authed;
  try{ await Auth.logout(); }catch(e){}
  wipeApp();
  clearLoginError();
  if(wasAuthed && reason==='EXPIRED') showLoginError('EXPIRED');
  const u=document.getElementById('login-user'); if(u && !u.value) u.value=AUTH_CONFIG.demoProfiles[pickedRole]||'';
}

/* ---- Garde d'accès + surveillance de l'expiration de session ---- */
function requireAuth(){
  if(state.authed && Auth.stillValid()) return true;
  if(state.authed) logout('EXPIRED');
  return false;
}
let sessionTimer=null;
function startSessionWatch(){ stopSessionWatch(); sessionTimer=setInterval(()=>{ if(state.authed && !Auth.stillValid()) logout('EXPIRED'); },15000); }
function stopSessionWatch(){ if(sessionTimer){ clearInterval(sessionTimer); sessionTimer=null; } }
window.addEventListener('pageshow',e=>{ if(e.persisted && state.authed && !Auth.stillValid()) logout('EXPIRED'); });   // bouton « retour » / cache navigateur
