/* ---------- COMMANDES ---------- */
function commandesHTML(){
  const rows=DB.commandes.map(c=>`<tr>
    <td class="mono rowlink" style="cursor:pointer" onclick="viewCommande('${c.num}')">${c.num}</td>
    <td>${cliName(c.client)}</td><td>${c.date}</td>
    <td>${c.produits.map(p=>prodName(p.p)).join(', ')}</td>
    <td>${c.produits.reduce((a,p)=>a+p.qte,0)} kg</td>
    <td>${c.destination}</td><td>${c.dateSouhaite}</td>
    <td><span class="pill ${pillClass(c.statut)}">${c.statut}</span></td>
  </tr>`).join('');
  return head("Commandes","Suivi des commandes clients, du brouillon jusqu'à la livraison.",
    `<button class="btn btn-forest" onclick="openCmdModal()">${ic('plus',14)} Nouvelle commande</button>`) +
  `<div class="table-wrap"><div style="overflow-x:auto;"><table><thead><tr><th>N° commande</th><th>Client</th><th>Date</th><th>Produits</th><th>Quantité</th><th>Destination</th><th>Date souhaitée</th><th>Statut</th></tr></thead>
  <tbody>${rows||`<tr class="empty-row"><td colspan="8">Aucune commande.</td></tr>`}</tbody></table></div></div>
  <div id="cmd-detail"></div>`;
}
function viewCommande(num){
  const c=DB.commandes.find(x=>x.num===num); if(!c) return;
  const statuts=["Brouillon","Confirmée","En préparation","Prête","Expédiée","Livrée","Annulée"];
  document.getElementById('cmd-detail').innerHTML=`
  <div class="card" style="margin-top:18px;">
    <h3>Détail commande <span class="mono tag">${c.num}</span></h3>
    <div class="grid-2" style="margin-bottom:0;">
      <div>
        <table>
          <tr><td style="color:var(--ink-600);padding:5px 0;">Client</td><td style="text-align:right;font-weight:600;">${cliName(c.client)}</td></tr>
          <tr><td style="color:var(--ink-600);padding:5px 0;">Destination</td><td style="text-align:right;font-weight:600;">${c.destination}</td></tr>
          <tr><td style="color:var(--ink-600);padding:5px 0;">Date souhaitée</td><td style="text-align:right;font-weight:600;">${c.dateSouhaite}</td></tr>
        </table>
        <div style="margin-top:14px;">
          <label style="font-size:12px;font-weight:600;color:var(--ink-600);">Ligne(s) de commande</label>
          <table style="margin-top:6px;"><thead><tr><th>Produit</th><th>Format</th><th>Quantité</th></tr></thead>
          <tbody>${c.produits.map(p=>`<tr><td>${prodName(p.p)}</td><td>${p.format}</td><td>${fmt(p.qte)} kg${p.colis?` — ${p.colis} colis / ${p.palettes} pal.`:''}</td></tr>`).join('')}</tbody></table>
        </div>
      </div>
      <div>
        <label style="font-size:12px;font-weight:600;color:var(--ink-600);">Statut de la commande</label>
        <select style="width:100%;margin-top:6px;padding:9px;border-radius:6px;border:1px solid var(--line);" onchange="setCmdStatus('${c.num}',this.value)">
          ${statuts.map(s=>`<option ${s===c.statut?'selected':''}>${s}</option>`).join('')}
        </select>
        <button class="btn btn-forest" style="width:100%;margin-top:10px;" onclick="createExpedition('${c.num}')">${ic('truck',14)} Créer l'expédition</button>
        <button class="btn" style="width:100%;margin-top:8px;" onclick="document.getElementById('cmd-detail').innerHTML=''">Fermer</button>
      </div>
    </div>
  </div>`;
}
function setCmdStatus(num,statut){ const c=DB.commandes.find(x=>x.num===num); if(c){ c.statut=statut; refreshPage('commandes'); viewCommande(num); toast('Statut mis à jour : '+statut); } }
function openCmdModal(){
  openModal(`
  <div class="modal-head"><h3>Nouvelle commande</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
  <div class="modal-body"><div class="form-grid">
    <div class="field"><label>Client</label><select id="cm-client">${DB.clients.map(c=>`<option value="${c.id}">${c.nom}</option>`).join('')}</select></div>
    <div class="field"><label>Destination</label><select id="cm-dest">${DB.destinations.map(d=>`<option>${d}</option>`).join('')}</select></div>
    <div class="field"><label>Produit</label><select id="cm-produit">${DB.produits.map(p=>`<option value="${p.ref}">${p.nom}</option>`).join('')}</select></div>
    <div class="field"><label>Quantité (kg)</label><input type="number" id="cm-qte" placeholder="1000"></div>
    <div class="field"><label>Format</label><select id="cm-format"><option>Barquette</option><option>Carton</option><option>Plateau</option></select></div>
    <div class="field"><label>Date souhaitée</label><input type="date" id="cm-dsouhaite"></div>
  </div></div>
  <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitCmd()">Créer (brouillon)</button></div>`);
}
function submitCmd(){
  const num='CMD-2026-'+String(Math.max(...DB.commandes.map(c=>+c.num.slice(-4)))+1).padStart(4,'0');
  DB.commandes.push({num, client:val('cm-client'), date:new Date().toISOString().slice(0,10), produits:(()=>{const pr=prodOf(val('cm-produit')),w=pr.poidsColis,col=Math.max(1,Math.round((Number(val('cm-qte'))||0)/w));return [{p:pr.ref,qte:col*w,colis:col,palettes:Math.ceil(col/pr.paletteColis),format:val('cm-format')}];})(), destination:val('cm-dest'), dateSouhaite:val('cm-dsouhaite'), statut:'Brouillon'});
  closeModal(); refreshPage('commandes'); toast('Commande créée en brouillon : '+num);
}
function createExpedition(cmdNum){
  const c=DB.commandes.find(x=>x.num===cmdNum); if(!c) return;
  if(DB.expeditions.some(e=>e.commande===c.num)){ toast('Une expédition existe déjà pour cette commande.','error'); return; }
  const num='EXPD-2026-'+String(Math.max(0,...DB.expeditions.map(e=>+e.num.slice(-4)))+1).padStart(4,'0');
  DB.expeditions.push({num,commande:c.num,client:c.client,destination:c.destination,transporteur:'À définir',vehicule:'À définir',chargement:c.dateSouhaite||TODAY,depart:'',livraison:'',
    palettes:c.produits.reduce((a,p)=>a+(p.palettes||0),0),colis:c.produits.reduce((a,p)=>a+(p.colis||0),0),poids:c.produits.reduce((a,p)=>a+p.qte,0),temp:'10°C',statut:'Planifiée'});
  if(['Brouillon','Confirmée'].includes(c.statut)) c.statut='En préparation';
  refreshPage('commandes'); toast('Expédition '+num+' créée à partir de la commande.'); navigate('expeditions');
}
