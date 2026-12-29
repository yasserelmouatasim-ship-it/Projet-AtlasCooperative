/* ---------- PRODUITS ---------- */
function produitsHTML(){
  TABLE_REGISTRY['produits']={
    key:'produits', arr:DB.produits, title:'un produit',
    cols:[
      {label:'Réf.', render:r=>`<span class="mono">${r.ref}</span>`},
      {label:'Nom', render:r=>`<b>${r.nom}</b>`},
      {label:'Variété', render:r=>r.variete},
      {label:'Calibre', render:r=>r.calibre},
      {label:'Conditionnement', render:r=>r.cond},
      {label:'Marque', render:r=>r.marque},
      {label:'Statut', render:r=>`<span class="pill ${pillClass(r.statut)}">${r.statut}</span>`},
    ],
    addFields:[
      {name:'nom',label:'Nom du produit',ph:'Ex : Tomate grappe'},
      {name:'variete',label:'Variété'},
      {name:'calibre',label:'Calibre',ph:'Ex : 47-57mm'},
      {name:'unite',label:'Unité',ph:'kg'},
      {name:'poids',label:'Poids conditionnement',ph:'250g'},
      {name:'cond',label:'Type de conditionnement',type:'select',options:[{v:'Barquette',t:'Barquette'},{v:'Carton',t:'Carton'},{v:'Plateau',t:'Plateau'},{v:'Shaker',t:'Shaker'},{v:'Vrac',t:'Vrac'}]},
      {name:'marque',label:'Marque',ph:'Atlas Fresh'},
    ],
    onAdd:v=>({ref:'PRD-'+String(DB.produits.length+1).padStart(3,'0'), nom:v.nom||'Nouveau produit', variete:v.variete, calibre:v.calibre, unite:v.unite||'kg', poids:v.poids, cond:v.cond||'Barquette', marque:v.marque||'Atlas Fresh', statut:'Actif'})
  };
  PAGE_OF_TABLE['produits']='produits';
  return head("Catalogue produits","Variétés de tomates suivies par la coopérative et leurs caractéristiques de conditionnement.") + genericTable(TABLE_REGISTRY['produits']);
}
