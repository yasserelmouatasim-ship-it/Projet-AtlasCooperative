/* ---------- STOCK ---------- */
function stocksHTML(){
  const info=DB.stocks.map(s=>{const phys=stockOf(s.produit),res=reserveOf(s.produit),dispo=phys-res,seuil=seuilOf(s),avg=avgDailyOut(s.produit);return {s,phys,res,dispo,seuil,avg,low:dispo<seuil};});
  const stockRows=info.map(i=>`<tr><td><b>${prodName(i.s.produit)}</b></td><td>${fmt(i.phys)} kg</td><td>${fmt(i.res)} kg</td><td><b>${fmt(i.dispo)} kg</b></td>
    <td>${fmt(i.seuil)} kg <span style="color:var(--ink-400);font-size:11px;">(${i.s.couvertureJours} j de ventes)</span></td><td>${i.avg?(i.dispo/i.avg).toFixed(1)+' j':'—'}</td>
    <td style="min-width:120px;"><div class="stat-bar"><div style="width:${Math.min(100,i.seuil?i.dispo/(i.seuil*2)*100:100)}%;background:${i.low?'var(--tomato-600)':'var(--moss-500)'};"></div></div></td>
    <td>${i.low?'<span class="pill red">Sous le seuil</span>':'<span class="pill green">Suffisant</span>'}</td></tr>`).join('');
  const movRows=[...DB.mouvements].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,40).map(m=>`<tr><td>${m.date}</td><td>${prodName(m.produit)}</td><td class="mono">${m.lot||'—'}</td><td style="color:${m.qte<0?'var(--tomato-600)':'var(--forest-800)'};font-weight:700;">${m.qte>0?'+':''}${fmt(m.qte)} kg</td><td><span class="pill ${m.type==='Entrée'?'green':'amber'}">${m.type}</span></td><td>${m.user}</td><td>${m.motif}</td></tr>`).join('');
  return head("Stock","Stock = somme des mouvements (entrées conditionnement − sorties expédition). Seuil = ventes moyennes/jour (28 j) × jours de couverture.",
    `<button class="btn btn-forest" onclick="openMovModal()">${ic('plus',14)} Mouvement manuel</button>`) +
  `<div class="grid-3">${info.map(i=>`<div class="kpi-card"><div class="label">${prodName(i.s.produit)}</div><div class="value">${fmt(i.dispo)}<span style="font-size:14px;color:var(--ink-400)"> kg dispo</span></div><div class="delta ${i.low?'warn':'up'}">${i.low?'Sous le seuil de '+fmt(i.seuil)+' kg':'Seuil : '+fmt(i.seuil)+' kg'} — physique ${fmt(i.phys)} kg</div></div>`).join('')}</div>
  <div class="card" style="margin-bottom:18px;"><h3>Stock par produit</h3><div style="overflow-x:auto;"><table><thead><tr><th>Produit</th><th>Physique</th><th>Réservé (palettes)</th><th>Disponible</th><th>Seuil min.</th><th>Couverture</th><th>Niveau</th><th>Statut</th></tr></thead><tbody>${stockRows}</tbody></table></div></div>
  <div class="card"><h3>Mouvements de stock <span class="tag">40 derniers</span></h3><div style="overflow-x:auto;"><table><thead><tr><th>Date</th><th>Produit</th><th>Lot</th><th>Quantité</th><th>Type</th><th>Utilisateur</th><th>Motif</th></tr></thead><tbody>${movRows}</tbody></table></div></div>`;
}
function openMovModal(){
  openModal(`
  <div class="modal-head"><h3>Mouvement de stock manuel</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
  <div class="modal-body"><div class="form-grid">
    <div class="field full"><label>Produit</label><select id="mv-produit">${DB.produits.map(p=>`<option value="${p.ref}">${p.nom}</option>`).join('')}</select></div>
    <div class="field"><label>Type</label><select id="mv-type"><option>Entrée</option><option>Sortie</option><option>Ajustement</option></select></div>
    <div class="field"><label>Quantité (kg)</label><input type="number" id="mv-qte" placeholder="0"></div>
    <div class="field full"><label>Motif</label><input id="mv-motif" placeholder="Ex : Correction inventaire"></div>
  </div></div>
  <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitMov()">Enregistrer</button></div>`);
}
function submitMov(){
  const produit=val('mv-produit'), type=val('mv-type'); let qte=Number(val('mv-qte'))||0;
  if(type==='Sortie') qte=-Math.abs(qte);
  DB.mouvements.unshift({date:TODAY,lot:'—',produit,qte,type,user:'Utilisateur actuel',motif:val('mv-motif')||'Mouvement manuel',ref:'—'});
  closeModal(); refreshPage('stocks'); toast('Mouvement de stock enregistré.');
}
