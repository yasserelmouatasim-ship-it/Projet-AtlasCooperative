/* ---------- HISTORIQUE DES ACTIONS ---------- */
function historiqueHTML(){
  const rows=DB.historique.map(h=>`<tr><td>${h.date}</td><td><b>${h.user}</b></td><td>${h.action}</td><td class="mono">${h.cible}</td><td>${h.avant}</td><td>${h.apres}</td></tr>`).join('');
  return head("Historique des actions","Journal d'audit des modifications réalisées dans l'application.") +
  `<div class="table-wrap"><div style="overflow-x:auto;"><table><thead><tr><th>Date</th><th>Utilisateur</th><th>Action</th><th>Élément</th><th>Avant</th><th>Après</th></tr></thead>
  <tbody>${rows}</tbody></table></div></div>`;
}

window.addEventListener('resize',()=>{
  document.getElementById('burger').style.display = (state.authed && window.innerWidth<980) ? 'flex':'none';
});
