/* ---------- CLIENTS ---------- */
function clientsHTML(){
  TABLE_REGISTRY['clients']={
    key:'clients', arr:DB.clients, title:'un client',
    cols:[
      {label:'ID', render:r=>`<span class="mono">${r.id}</span>`},
      {label:'Société', render:r=>`<b>${r.nom}</b>`},
      {label:'Pays', render:r=>r.pays},
      {label:'Ville', render:r=>r.ville},
      {label:'Contact', render:r=>r.contact},
      {label:'Type', render:r=>`<span class="pill blue">${r.type}</span>`},
    ],
    addFields:[
      {name:'nom',label:'Société',full:true},
      {name:'pays',label:'Pays',type:'select',options:DB.destinations.map(d=>({v:d,t:d}))},
      {name:'ville',label:'Ville'},
      {name:'contact',label:'Contact'},
      {name:'tel',label:'Téléphone'},
      {name:'email',label:'Email'},
      {name:'type',label:'Type de client',type:'select',options:[{v:'Grossiste',t:'Grossiste'},{v:'Importateur',t:'Importateur'},{v:'Distributeur',t:'Distributeur'}]},
    ],
    onAdd:v=>({id:'CLI-'+String(DB.clients.length+1).padStart(2,'0'), nom:v.nom||'Nouveau client', pays:v.pays, ville:v.ville, contact:v.contact, tel:v.tel, email:v.email, type:v.type||'Grossiste'})
  };
  PAGE_OF_TABLE['clients']='clients';
  return head("Clients","Portefeuille clients export — données fictives à des fins de démonstration.") + genericTable(TABLE_REGISTRY['clients']);
}
