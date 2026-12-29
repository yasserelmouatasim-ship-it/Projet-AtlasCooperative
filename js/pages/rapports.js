/* ---------- RAPPORTS ---------- */
function rapportsHTML(){
  return head("Rapports & statistiques","Analyse de la production, du stock, des commandes et des expéditions.",
    `<button class="btn" onclick="toast('Export PDF généré (démonstration).')">${ic('package',14)} PDF</button><button class="btn" onclick="toast('Export Excel généré (démonstration).')">${ic('layers',14)} Excel</button><button class="btn" onclick="toast('Export CSV généré (démonstration).')">${ic('box',14)} CSV</button>`) +
  `<div class="grid-2">
    <div class="card"><h3>Production par jour <span class="tag">14 derniers jours de récolte</span></h3><div class="chart-box"><canvas id="rp-prod-jour"></canvas></div></div>
    <div class="card"><h3>Commandes par destination</h3><div class="chart-box"><canvas id="rp-cmd-dest"></canvas></div></div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Évolution du stock</h3><div class="chart-box"><canvas id="rp-stock-evo"></canvas></div></div>
    <div class="card"><h3>Expéditions par mois</h3><div class="chart-box"><canvas id="rp-exp-mois"></canvas></div></div>
  </div>`;
}
function renderRapportsCharts(){
  const bd=sumBy(DB.recoltes,r=>r.date,r=>r.qte), days=Object.keys(bd).sort().slice(-14);
  mkChart('rp-prod-jour','bar',{labels:days.map(d=>d.slice(5)),datasets:[{label:'kg récoltés',data:days.map(d=>bd[d]),backgroundColor:'#4C8C5B',borderRadius:4}]});
  const byDest=sumBy(DB.commandes.filter(c=>c.statut!=='Annulée'),c=>c.destination,c=>c.produits.reduce((a,p)=>a+p.qte,0));
  mkChart('rp-cmd-dest','doughnut',{labels:Object.keys(byDest),datasets:[{data:Object.values(byDest),backgroundColor:['#C6402A','#4C8C5B','#B9791F','#2C5D8A','#1D4E38','#828C7C']}]});
  const t0=new Date(DB.mouvements.reduce((a,m)=>m.date<a?m.date:a,TODAY)), pts=[];
  for(let d=new Date(t0);d<=new Date(TODAY);d.setDate(d.getDate()+7)) pts.push(d.toISOString().slice(0,10));
  if(pts[pts.length-1]!==TODAY) pts.push(TODAY);
  mkChart('rp-stock-evo','line',{labels:pts.map(d=>d.slice(8)+'/'+d.slice(5,7)),datasets:DB.produits.map((p,i)=>({label:p.nom,data:pts.map(d=>DB.mouvements.filter(m=>m.produit===p.ref&&m.date<=d).reduce((a,m)=>a+m.qte,0)),borderColor:['#C6402A','#4C8C5B','#B9791F'][i%3],backgroundColor:'transparent',tension:0.35}))});
  const ym=['Jan','Fév','Mar','Avr','Mai','Jun','Juil','Aoû','Sep','Oct','Nov','Déc'], be=sumBy(DB.expeditions,e=>e.chargement.slice(0,7),()=>1), ke=Object.keys(be).sort();
  mkChart('rp-exp-mois','bar',{labels:ke.map(k=>ym[+k.slice(5,7)-1]),datasets:[{label:"Nombre d'expéditions",data:ke.map(k=>be[k]),backgroundColor:'#1D4E38',borderRadius:4}]});
}
