/* ---------- CERTIFICATIONS ---------- */
function certificationsHTML(){
  TABLE_REGISTRY['certifications']={
    key:'certifications', arr:DB.certifications, title:'une certification',
    cols:[
      {label:'Certification', render:r=>`<b>${r.nom}</b>`},
      {label:'Numéro', render:r=>`<span class="mono">${r.num}</span>`},
      {label:'Obtention', render:r=>r.obtention},
      {label:'Expiration', render:r=>r.expiration},
      {label:'Statut', render:r=>`<span class="pill ${pillClass(r.statut)}">${r.statut}</span>`},
    ],
    addFields:[
      {name:'nom',label:'Nom de la certification',type:'select',options:[{v:'GLOBALG.A.P.',t:'GLOBALG.A.P.'},{v:'GRASP',t:'GRASP'},{v:'BRCGS',t:'BRCGS'},{v:'SMETA',t:'SMETA'}]},
      {name:'num',label:'Numéro'},
      {name:'obtention',label:'Date d\'obtention',type:'date'},
      {name:'expiration',label:'Date d\'expiration',type:'date'},
    ],
    onAdd:v=>({nom:v.nom, num:v.num, obtention:v.obtention, expiration:v.expiration, statut:certStatus({expiration:v.expiration})})
  };
  PAGE_OF_TABLE['certifications']='certifications';
  const expSoon = DB.certifications.filter(c=>c.statut!=="Valide");
  return head("Certifications","Suivi des certifications qualité de l'exploitation.") +
   (expSoon.length? `<div class="card" style="border-color:var(--amber-600);background:var(--amber-100);margin-bottom:16px;"><h3 style="color:var(--amber-600);">⚠ ${expSoon.length} certification(s) à surveiller</h3><p style="margin:0;font-size:13px;color:var(--ink-600)">${expSoon.map(c=>c.nom+' — '+c.statut).join(' · ')}</p></div>`:'')
   + genericTable(TABLE_REGISTRY['certifications']);
}
