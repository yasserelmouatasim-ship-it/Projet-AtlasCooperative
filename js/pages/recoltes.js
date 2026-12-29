/* ---------- RÉCOLTES ---------- */
function recoltesHTML(){
  const rows=DB.recoltes.map((r,idx)=>`<tr>
    <td class="mono">${r.num}</td><td>${r.date}</td><td>${exploName(r.exploit)}</td><td>${r.parcelle}</td>
    <td>${prodName(r.produit)}</td><td>${r.qte} ${r.unite}</td><td>${r.operateur}</td>
    <td class="mono rowlink" style="cursor:pointer" onclick="navigate('tracabilite');document.getElementById('trace-input').value='${r.lot}';lookupLot();">${r.lot}</td>
    <td style="text-align:right;"><button class="btn btn-ghost btn-sm" onclick="deleteRecolte(${idx})">${ic('trash',14)}</button></td>
  </tr>`).join('');
  return head("Récoltes","Enregistrement des récoltes par exploitation — chaque récolte génère automatiquement un numéro de lot.",
    `<button class="btn btn-forest" onclick="openRecolteModal()">${ic('plus',14)} Nouvelle récolte</button>`) +
  `<div class="table-wrap"><div class="table-toolbar"><span style="font-size:12.5px;color:var(--ink-600);font-weight:600;">${DB.recoltes.length} récolte(s) enregistrée(s)</span></div>
  <div style="overflow-x:auto;"><table><thead><tr><th>N° récolte</th><th>Date</th><th>Exploitation</th><th>Serre / parcelle</th><th>Produit</th><th>Quantité</th><th>Opérateur</th><th>Lot généré</th><th></th></tr></thead>
  <tbody>${rows||`<tr class="empty-row"><td colspan="9">Aucune récolte enregistrée.</td></tr>`}</tbody></table></div></div>`;
}
function deleteRecolte(idx){ if(confirm("Supprimer cette récolte ?")){ DB.recoltes.splice(idx,1); refreshPage('recoltes'); } }
function openRecolteModal(){
  openModal(`
  <div class="modal-head"><h3>Nouvelle récolte</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
  <div class="modal-body"><div class="form-grid">
    <div class="field"><label>Date</label><input type="date" id="rc-date" value="2026-09-23"></div>
    <div class="field"><label>Exploitation</label><select id="rc-exploit">${DB.exploitations.map(e=>`<option value="${e.id}">${e.nom}</option>`).join('')}</select></div>
    <div class="field"><label>Serre / parcelle</label><input id="rc-parcelle" placeholder="Serre 4"></div>
    <div class="field"><label>Produit</label><select id="rc-produit">${DB.produits.map(p=>`<option value="${p.ref}">${p.nom}</option>`).join('')}</select></div>
    <div class="field"><label>Quantité (kg)</label><input type="number" id="rc-qte" placeholder="2500"></div>
    <div class="field"><label>Opérateur</label><input id="rc-operateur" placeholder="Nom de l'opérateur"></div>
    <div class="field full"><label>Remarques</label><textarea id="rc-remarques" rows="2"></textarea></div>
  </div>
  <p style="font-size:12px;color:var(--ink-400);margin-top:10px;">Un numéro de lot sera généré automatiquement à l'enregistrement (ex : LOT-2026-${String(DB.lots.length+1).padStart(5,'0')}).</p>
  </div>
  <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitRecolte()">Enregistrer et générer le lot</button></div>
  `);
}
function submitRecolte(){
  const date=val('rc-date'), exploit=val('rc-exploit'), parcelle=val('rc-parcelle'), produit=val('rc-produit'), qte=Number(val('rc-qte'))||0, operateur=val('rc-operateur');
  const numRec = 'REC-2026-'+String(DB.recoltes.length+1).padStart(4,'0');
  const numLot = 'LOT-2026-'+String(DB.lots.length+1).padStart(5,'0');
  DB.recoltes.push({num:numRec,date,exploit,parcelle,produit,qte,unite:'kg',operateur,lot:numLot});
  DB.lots.push({num:numLot,exploit,parcelle,produit,dateRecolte:date,qInit:qte,qTri:0,qCond:0,qStock:0,qExp:0,statut:'Réceptionné',commande:'',destination:''});
  closeModal(); refreshPage('recoltes'); toast(`Récolte enregistrée — lot ${numLot} généré.`);
}
function val(id){ return document.getElementById(id).value; }
