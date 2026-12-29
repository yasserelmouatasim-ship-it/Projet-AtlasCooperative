/* ---------- SIDEBAR ---------- */
/* Menu mobile : un clic en dehors du menu le referme */
document.addEventListener('click',e=>{
  const sb=document.getElementById('sidebar');
  if(sb && sb.classList.contains('open') && !e.target.closest('#sidebar') && !e.target.closest('#burger')) sb.classList.remove('open');
});
function allowedPages(){
  const r=ROLES[state.role];
  if(!r) return [];
  if(r.pages==="ALL") return NAV.flatMap(s=>s.items.map(i=>i.key));
  return r.pages;
}
function buildSidebar(){
  const allowed=allowedPages();
  const sb=document.getElementById('sidebar');
  let html=`<div class="sidebar-brand"><div class="brand-mark">
      <!-- AJOUTER MON LOGO ICI : assets/gta.png -->
      <img src="assets/gta.png" alt="Atlas Gestion" class="brand-logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
      <span class="brand-fallback">A</span>
      <!-- FIN LOGO -->
    </div><div><div class="brand-name" style="color:white;font-size:16px;">Atlas Gestion</div><div class="ar" style="font-size:11px;color:rgba(251,249,243,0.55);">تسيير أطلس</div></div></div>`;
  NAV.forEach(sec=>{
    const items=sec.items.filter(i=>allowed.includes(i.key));
    if(!items.length) return;
    html+=`<div class="nav-section-label">${secLabel(sec.sec)}</div>`;
    items.forEach(i=>{
      html+=`<button class="nav-item" data-page="${i.key}" onclick="navigate('${i.key}')">${ic(i.icon)}<span>${navLabel(i.key,i.label)}</span></button>`;
    });
  });
  html+=`<div class="sidebar-foot">Coopérative Agricole Atlas<br>Environnement de démonstration</div>`;
  sb.innerHTML=html;
}
function navigate(key){
  if(!requireAuth()) return;                                         // pas de session valide → aucune page accessible
  if(!allowedPages().includes(key)){ toast("Accès non autorisé pour ce rôle."); return; }
  state.page=key;
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.page===key));
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.id==='page-'+key));
  if(window.innerWidth<980) document.getElementById('sidebar').classList.remove('open');
  closeAllDrops();
  window.scrollTo(0,0);
  if(key==='dashboard') renderDashboardCharts();
  if(key==='rapports') renderRapportsCharts();
}
