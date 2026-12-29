/* ---------- GLOBAL SEARCH ---------- */
function onGlobalSearch(q){
  const box=document.getElementById('search-results');
  if(!q || q.length<2){ box.classList.remove('open'); return; }
  q=q.toLowerCase();
  let results=[];
  DB.lots.forEach(l=>{ if(l.num.toLowerCase().includes(q)) results.push({label:l.num, sub:`Lot — ${prodName(l.produit)}`, action:()=>{navigate('tracabilite'); document.getElementById('trace-input').value=l.num; lookupLot();}}); });
  DB.clients.forEach(c=>{ if(c.nom.toLowerCase().includes(q)) results.push({label:c.nom, sub:`Client — ${c.pays}`, action:()=>navigate('clients')}); });
  DB.commandes.forEach(c=>{ if(c.num.toLowerCase().includes(q)) results.push({label:c.num, sub:`Commande — ${cliName(c.client)}`, action:()=>navigate('commandes')}); });
  DB.exploitations.forEach(e=>{ if(e.nom.toLowerCase().includes(q)) results.push({label:e.nom, sub:`Exploitation — ${e.loc}`, action:()=>navigate('exploitations')}); });
  DB.palettes.forEach(p=>{ if(p.num.toLowerCase().includes(q)) results.push({label:p.num, sub:`Palette — ${prodName(p.produit)}`, action:()=>navigate('palettes')}); });
  results=results.slice(0,7);
  if(!results.length){ box.innerHTML=`<div style="padding:14px;color:var(--ink-400);font-size:13px;">Aucun résultat pour « ${q} »</div>`; }
  else { box.innerHTML=results.map((r,idx)=>`<div class="notif-item" style="cursor:pointer" onclick="searchAction(${idx})"><div><div class="t">${r.label}</div><div class="d">${r.sub}</div></div></div>`).join(''); window._searchActions=results.map(r=>r.action); }
  box.classList.add('open');
}
function searchAction(i){ window._searchActions[i](); document.getElementById('search-results').classList.remove('open'); document.getElementById('global-search').value=''; }
