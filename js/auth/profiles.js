/* ---------- LOGIN : profils ---------- */
let pickedRole='admin';
function buildRoleGrid(){
  const g=document.getElementById('role-grid');
  g.innerHTML=Object.keys(ROLES).map(k=>
    `<button type="button" class="role-pick ${k===pickedRole?'active':''}" onclick="pickRole('${k}')">${ROLES[k].label}</button>`
  ).join('');
}
function pickRole(k){
  pickedRole=k; buildRoleGrid();
  const u=document.getElementById('login-user'); if(AUTH_CONFIG.demoProfiles[k]) u.value=AUTH_CONFIG.demoProfiles[k];
  document.getElementById('login-pass').value='';
  clearLoginError();
}
document.getElementById('login-user').value = AUTH_CONFIG.demoProfiles[pickedRole]||'';
applyLanguage();
buildRoleGrid();
if(AUTH_CONFIG.mode==='local-dev') console.warn('[Atlas Gestion] Authentification en mode "local-dev" : réservé au développement. Configurez AUTH_CONFIG.mode = "backend" pour une vraie authentification.');

document.getElementById('ls-exp').textContent=DB.exploitations.length;
document.getElementById('ls-ha').textContent=DB.exploitations.reduce((a,e)=>a+e.surface,0)+' ha';
document.getElementById('ls-var').textContent=DB.produits.length;
