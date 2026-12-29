/* ---------- CHAMBRE FROIDE ---------- */
function chambreFroideHTML(){
  TABLE_REGISTRY['chambreFroide']={
    key:'chambreFroide', arr:DB.chambreFroide, title:'une entrée en chambre froide',
    cols:[
      {label:'Lot', render:r=>`<span class="mono">${r.lot}</span>`},
      {label:'Produit', render:r=>prodName(r.produit)},
      {label:'Quantité', render:r=>r.qte+' kg'},
      {label:'Entrée', render:r=>r.entree},
      {label:'Emplacement', render:r=>r.emplacement},
      {label:'Température', render:r=>r.temp},
      {label:'Sortie', render:r=>r.sortie||'—'},
      {label:'Statut', render:r=>`<span class="pill ${pillClass(r.statut)}">${r.statut}</span>`},
    ],
    addFields:[
      {name:'lot',label:'Lot',type:'select',options:DB.lots.map(l=>({v:l.num,t:l.num}))},
      {name:'qte',label:'Quantité (kg)',type:'number'},
      {name:'entree',label:'Date d\'entrée',type:'date'},
      {name:'emplacement',label:'Emplacement',ph:'CF-1 / Rack A1'},
      {name:'temp',label:'Température',ph:'6°C'},
    ],
    onAdd:v=>{ const lot=DB.lots.find(l=>l.num===v.lot); return {lot:v.lot, produit:lot?lot.produit:'', qte:Number(v.qte)||0, entree:v.entree, emplacement:v.emplacement, temp:v.temp, sortie:'', statut:'Stocké'};}
  };
  PAGE_OF_TABLE['chambreFroide']='chambre-froide';
  const CHAMBRES=[{id:'CF-1',capacite:24000,plageMin:8,plageMax:12},{id:'CF-2',capacite:16000,plageMin:8,plageMax:12}];
  const capCards = CHAMBRES.map(ch=>{
    const occ = DB.chambreFroide.filter(c=>c.emplacement.startsWith(ch.id) && c.statut!=='Sorti').reduce((a,c)=>a+c.qte,0);
    const pct = Math.min(100, Math.round(occ/ch.capacite*100));
    const tempVal = parseFloat((DB.chambreFroide.find(c=>c.emplacement.startsWith(ch.id))||{}).temp) || 6;
    const tempAlert = tempVal < ch.plageMin || tempVal > ch.plageMax;
    const color = pct>90?'var(--tomato-600)':pct>70?'var(--amber-600)':'var(--forest-600)';
    const circ = 2*Math.PI*40;
    return `<div class="card" style="display:flex;gap:16px;align-items:center;">
      <div class="capacity-ring"><svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="40" fill="none" stroke="#EEEBE1" stroke-width="8"/>
        <circle cx="48" cy="48" r="40" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ*(1-pct/100)}"/>
      </svg><div class="pct">${pct}%</div></div>
      <div style="flex:1;">
        <div style="font-weight:700;font-size:14.5px;">${ch.id} <span class="tag" style="font-weight:600;color:var(--ink-400);">Capacité : ${ch.capacite} kg — Donnée de démonstration</span></div>
        <div style="font-size:12.5px;color:var(--ink-600);margin-top:2px;">${occ} kg occupés · Température actuelle : ${tempVal}°C (plage ${ch.plageMin}–${ch.plageMax}°C)</div>
        ${tempAlert?`<div class="pill red" style="margin-top:6px;">⚠ Température hors plage</div>`:`<div class="pill green" style="margin-top:6px;">Température normale</div>`}
      </div>
    </div>`;
  }).join('');
  return head("Chambre froide","Suivi des lots stockés en froid positif avant expédition.") +
    `<div class="grid-2">${capCards}</div>` +
    genericTable(TABLE_REGISTRY['chambreFroide']);
}
