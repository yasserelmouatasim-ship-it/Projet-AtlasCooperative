/* ---------- EXPÉDITIONS ---------- */
function expeditionsHTML(){
  const rows=[...DB.expeditions].sort((a,b)=>b.chargement.localeCompare(a.chargement)).map(e=>`<tr><td class="mono">${e.num}</td><td class="mono">${e.commande}</td><td>${cliName(e.client)}</td><td>${e.destination}</td><td>${e.transporteur}<div style="font-size:11px;color:var(--ink-400)">${e.vehicule}</div></td><td>${e.chargement}</td><td>${e.livraison||'—'}</td><td>${e.palettes} pal. / ${fmt(e.colis)} colis</td><td>${fmt(e.poids)} kg</td><td>${e.temp}</td><td><span class="pill ${pillClass(e.statut)}">${e.statut}</span></td></tr>`).join('');
  return head("Expéditions","Organisation et suivi logistique des expéditions vers l'export.") +
  `<div class="table-wrap"><div style="overflow-x:auto;"><table><thead><tr><th>N° expédition</th><th>Commande</th><th>Client</th><th>Destination</th><th>Transporteur</th><th>Chargement</th><th>Livraison</th><th>Palettes / colis</th><th>Poids net</th><th>Temp.</th><th>Statut</th></tr></thead>
  <tbody>${rows||`<tr class="empty-row"><td colspan="11">Aucune expédition.</td></tr>`}</tbody></table></div></div>`;
}
