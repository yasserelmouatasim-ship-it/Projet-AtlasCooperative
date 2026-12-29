/* ---------- CONDITIONNEMENT ---------- */
function conditionnementHTML(){
  const rows=DB.conditionnement.map(c=>`<tr><td class="mono">${c.id}</td><td class="mono">${c.lot}</td><td>${prodName(c.produit)}</td><td>${c.format}</td><td>${c.poidsUnite} kg</td><td>${c.nbColis}</td><td><b>${c.poidsTotal} kg</b></td><td>${c.marque}</td><td>${c.date}</td></tr>`).join('');
  return head("Conditionnement","Opérations de conditionnement par lot — le poids total est calculé automatiquement.",
    `<button class="btn btn-forest" onclick="openCondModal()">${ic('plus',14)} Nouvelle opération</button>`) +
  `<div class="table-wrap"><div style="overflow-x:auto;"><table><thead><tr><th>ID</th><th>Lot</th><th>Produit</th><th>Format</th><th>Poids unitaire</th><th>Nb colis</th><th>Poids total</th><th>Marque</th><th>Date</th></tr></thead>
  <tbody>${rows||`<tr class="empty-row"><td colspan="9">Aucune opération enregistrée.</td></tr>`}</tbody></table></div></div>`;
}
function openCondModal(){
  const availableLots = DB.lots.filter(l=>l.qTri>0);
  openModal(`
  <div class="modal-head"><h3>Nouvelle opération de conditionnement</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
  <div class="modal-body"><div class="form-grid">
    <div class="field full"><label>Lot</label><select id="cd-lot">${availableLots.map(l=>`<option value="${l.num}" data-produit="${l.produit}">${l.num} — ${prodName(l.produit)}</option>`).join('')}</select></div>
    <div class="field"><label>Format</label><select id="cd-format"><option>Barquette</option><option>Carton</option><option>Plateau</option><option>Shaker</option><option>Vrac</option></select></div>
    <div class="field"><label>Marque</label><input id="cd-marque" value="Atlas Fresh"></div>
    <div class="field"><label>Poids unitaire (kg)</label><input type="number" step="0.01" id="cd-poidsu" oninput="calcCondPreview()" placeholder="0.25"></div>
    <div class="field"><label>Nombre de colis</label><input type="number" id="cd-nbcolis" oninput="calcCondPreview()" placeholder="0"></div>
    <div class="field"><label>Date</label><input type="date" id="cd-date" value="2026-09-23"></div>
    <div class="field"><label>Opérateur</label><input id="cd-operateur"></div>
  </div>
  <div id="cond-preview" style="margin-top:14px;padding:12px 14px;background:var(--sand-100);border-radius:8px;font-size:13px;font-weight:600;"></div>
  </div>
  <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitCond()">Enregistrer</button></div>
  `);
  calcCondPreview();
}
function calcCondPreview(){
  const pu=Number(document.getElementById('cd-poidsu').value)||0, n=Number(document.getElementById('cd-nbcolis').value)||0;
  document.getElementById('cond-preview').textContent = `Poids total calculé : ${(pu*n).toFixed(1)} kg`;
}
function submitCond(){
  const sel=document.getElementById('cd-lot'); const lot=sel.value; const produit=sel.options[sel.selectedIndex].dataset.produit;
  const poidsUnite=Number(val('cd-poidsu'))||0, nbColis=Math.round(Number(val('cd-nbcolis'))||0);
  const id='COND-'+(500+DB.conditionnement.length+1);
  DB.conditionnement.push({id,lot,produit,format:val('cd-format'),poidsUnite,nbColis,poidsTotal:+(poidsUnite*nbColis).toFixed(1),marque:val('cd-marque'),date:val('cd-date'),operateur:val('cd-operateur')});
  const l=DB.lots.find(x=>x.num===lot); if(l){ l.qCond=+(poidsUnite*nbColis).toFixed(1); l.qStock=l.qCond; l.statut='En stock'; }
  DB.mouvements.unshift({date:val('cd-date'),produit,lot,qte:+(poidsUnite*nbColis).toFixed(1),type:'Entrée',user:val('cd-operateur')||'—',motif:`Conditionnement ${lot}`,ref:id});
  closeModal(); refreshPage('conditionnement'); toast('Conditionnement enregistré — stock mis à jour.');
}
