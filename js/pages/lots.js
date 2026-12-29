/* ---------- LOTS ---------- */
function lotsHTML(){
  const rows=DB.lots.map(l=>`<tr>
    <td class="mono rowlink" style="cursor:pointer" onclick="navigate('tracabilite');document.getElementById('trace-input').value='${l.num}';lookupLot();">${l.num}</td>
    <td>${exploName(l.exploit)}</td><td>${prodName(l.produit)}</td><td>${l.dateRecolte}</td>
    <td>${l.qInit} kg</td><td>${l.qStock} kg</td><td>${l.qExp} kg</td>
    <td><span class="pill ${pillClass(l.statut)}">${l.statut}</span></td>
    <td>${l.destination||'—'}</td>
  </tr>`).join('');
  return head("Lots","Vue d'ensemble de tous les lots de production, du champ à l'expédition.") +
  `<div class="table-wrap"><div class="table-toolbar">
    <div class="filter-row">
      <select onchange="filterLots(this.value)"><option value="">Tous les statuts</option>${[...new Set(DB.lots.map(l=>l.statut))].map(s=>`<option>${s}</option>`).join('')}</select>
    </div>
    <span style="font-size:12.5px;color:var(--ink-600);font-weight:600;">${DB.lots.length} lot(s)</span>
  </div>
  <div style="overflow-x:auto;"><table id="lots-table"><thead><tr><th>Lot</th><th>Exploitation</th><th>Produit</th><th>Récolté le</th><th>Qté initiale</th><th>En stock</th><th>Expédié</th><th>Statut</th><th>Destination</th></tr></thead>
  <tbody>${rows}</tbody></table></div></div>`;
}
function filterLots(s){
  document.querySelectorAll('#lots-table tbody tr').forEach(tr=>{
    const statut=tr.children[7]?.textContent.trim();
    tr.style.display = (!s || statut===s || statut===TR(s)) ? '' : 'none';
  });
}
