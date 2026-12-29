/* ---------- TRI & CALIBRAGE ---------- */
function triHTML(){
  const rows=DB.tri.map(t=>{
    const total=t.qA+t.qB+t.rebut;
    const pA=((t.qA/total)*100).toFixed(1), pB=((t.qB/total)*100).toFixed(1), pR=((t.rebut/total)*100).toFixed(1);
    return `<tr><td class="mono">${t.lot}</td><td>${t.date}</td><td>${t.operateur}</td><td>${t.calibre}</td>
    <td>${t.qA} kg <span style="color:var(--ink-400);font-size:11px;">(${pA}%)</span></td>
    <td>${t.qB} kg <span style="color:var(--ink-400);font-size:11px;">(${pB}%)</span></td>
    <td>${t.rebut} kg <span style="color:var(--ink-400);font-size:11px;">(${pR}%)</span></td>
    <td><b>${total} kg</b></td></tr>`;
  }).join('');
  return head("Tri & calibrage","Résultats de tri par lot avec calcul automatique du rendement.",
    `<button class="btn btn-forest" onclick="openTriModal()">${ic('plus',14)} Nouveau tri</button>`) +
  `<div class="table-wrap"><div style="overflow-x:auto;"><table><thead><tr><th>Lot</th><th>Date</th><th>Opérateur</th><th>Calibre</th><th>Qualité A</th><th>Qualité B</th><th>Rebut</th><th>Total trié</th></tr></thead>
  <tbody>${rows||`<tr class="empty-row"><td colspan="8">Aucun tri enregistré.</td></tr>`}</tbody></table></div></div>`;
}
function openTriModal(){
  const availableLots = DB.lots.filter(l=>!DB.tri.find(t=>t.lot===l.num));
  openModal(`
  <div class="modal-head"><h3>Enregistrer un tri / calibrage</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
  <div class="modal-body">
  <div class="form-grid">
    <div class="field full"><label>Lot</label><select id="tr-lot" onchange="updateTriInitQty()">${availableLots.map(l=>`<option value="${l.num}" data-qty="${l.qInit}">${l.num} — ${prodName(l.produit)} (${l.qInit} kg)</option>`).join('')}</select></div>
    <div class="field"><label>Date</label><input type="date" id="tr-date" value="2026-09-23"></div>
    <div class="field"><label>Opérateur</label><input id="tr-op" placeholder="Nom de l'opérateur"></div>
    <div class="field"><label>Calibre</label><input id="tr-calibre" placeholder="Ex : 12-14mm"></div>
    <div class="field"><label>Quantité initiale (kg)</label><input type="number" id="tr-init" disabled></div>
    <div class="field"><label>Qualité A (kg)</label><input type="number" id="tr-qa" oninput="calcTriPreview()" placeholder="0"></div>
    <div class="field"><label>Qualité B (kg)</label><input type="number" id="tr-qb" oninput="calcTriPreview()" placeholder="0"></div>
    <div class="field"><label>Rebut (kg)</label><input type="number" id="tr-rebut" oninput="calcTriPreview()" placeholder="0"></div>
    <div class="field full"><label>Remarques</label><textarea id="tr-remarques" rows="2"></textarea></div>
  </div>
  <div id="tri-preview" style="margin-top:14px;padding:12px 14px;background:var(--sand-100);border-radius:8px;font-size:12.5px;"></div>
  </div>
  <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitTri()">Enregistrer</button></div>
  `);
  updateTriInitQty();
}
function updateTriInitQty(){
  const sel=document.getElementById('tr-lot'); const opt=sel.options[sel.selectedIndex];
  document.getElementById('tr-init').value = opt?opt.dataset.qty:0;
  calcTriPreview();
}
function calcTriPreview(){
  const init=Number(document.getElementById('tr-init').value)||0;
  const qa=Number(document.getElementById('tr-qa').value)||0;
  const qb=Number(document.getElementById('tr-qb').value)||0;
  const rebut=Number(document.getElementById('tr-rebut').value)||0;
  const total=qa+qb+rebut;
  const rendement = init? ((qa+qb)/init*100).toFixed(1) : '0.0';
  document.getElementById('tri-preview').innerHTML = `Total trié : <b>${total} kg</b> ${total>init?'<span style="color:var(--tomato-600)"> — dépasse la quantité initiale !</span>':''} &nbsp;·&nbsp; Rendement (A+B / initial) : <b>${rendement}%</b>`;
}
function submitTri(){
  const lot=val('tr-lot'), date=val('tr-date'), operateur=val('tr-op'), calibre=val('tr-calibre');
  const qA=Number(val('tr-qa'))||0, qB=Number(val('tr-qb'))||0, rebut=Number(val('tr-rebut'))||0;
  DB.tri.push({lot,date,operateur,calibre,qA,qB,rebut,remarques:val('tr-remarques')});
  const l=DB.lots.find(x=>x.num===lot); if(l){ l.qTri=qA+qB; l.statut='En conditionnement'; }
  closeModal(); refreshPage('tri'); toast('Tri enregistré et rendement calculé.');
}
