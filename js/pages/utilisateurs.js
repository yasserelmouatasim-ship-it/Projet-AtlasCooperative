/* ---------- UTILISATEURS ---------- */
function utilisateursHTML(){
  TABLE_REGISTRY['utilisateurs']={
    key:'utilisateurs', arr:DB.utilisateurs, title:'un utilisateur',
    cols:[
      {label:'Nom', render:r=>`<b>${r.nom}</b>`},
      {label:'Email', render:r=>r.email},
      {label:'Rôle', render:r=>`<span class="pill blue">${ROLES[r.role].label}</span>`},
      {label:'Statut', render:r=>`<span class="pill ${pillClass(r.statut)}">${r.statut}</span>`},
    ],
    addFields:[
      {name:'nom',label:'Nom complet',full:true},
      {name:'email',label:'Email',full:true},
      {name:'role',label:'Rôle',type:'select',options:Object.keys(ROLES).map(k=>({v:k,t:ROLES[k].label}))},
    ],
    onAdd:v=>({nom:v.nom, email:v.email, role:v.role||'lecture', statut:'Actif'})
  };
  PAGE_OF_TABLE['utilisateurs']='utilisateurs';
  const modules=["Exploitations","Récoltes / Lots","Traçabilité","Stock","Chambre froide / Palettes","Clients / Commandes","Expéditions","Statistiques","Administration"];
  const roleModuleMap={
    admin:[1,1,1,1,1,1,1,1,1], production:[1,1,1,0,0,0,0,1,0], logistique:[0,0,0,1,1,0,1,1,0], commercial:[0,0,0,0,0,1,1,1,0], lecture:[1,1,1,1,0,1,1,1,0]
  };
  return head("Utilisateurs & rôles","Comptes internes et matrice des permissions par rôle.") +
    genericTable(TABLE_REGISTRY['utilisateurs']) +
    `<div class="card" style="margin-top:18px;"><h3>Matrice des permissions</h3>
    <div style="overflow-x:auto;"><table class="perm-matrix"><thead><tr><th>Module</th>${Object.keys(ROLES).map(k=>`<th>${ROLES[k].label}</th>`).join('')}</tr></thead>
    <tbody>${modules.map((m,i)=>`<tr><td>${m}</td>${Object.keys(ROLES).map(k=>`<td>${roleModuleMap[k][i]?'<span class="check-yes">✓</span>':'<span class="check-no">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div></div>`;
}
