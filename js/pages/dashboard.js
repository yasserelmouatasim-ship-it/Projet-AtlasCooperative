/* ---------- DASHBOARD ---------- */
function dashboardHTML(){
  const totalSurface=DB.exploitations.reduce((a,e)=>a+e.surface,0), activeExp=DB.exploitations.filter(e=>e.statut==="Active").length;
  const lotsEnCours=DB.lots.filter(l=>l.statut!=="Expédié").length, stockTotal=DB.stocks.reduce((a,s)=>a+stockOf(s.produit),0);
  const cmdEnCours=DB.commandes.filter(c=>!["Livrée","Annulée"].includes(c.statut)).length, cmdAttente=DB.commandes.filter(c=>["Brouillon","Confirmée"].includes(c.statut)).length;
  const expPrevues=DB.expeditions.filter(e=>e.statut!=="Livrée").length, expRealisees=DB.expeditions.filter(e=>e.statut==="Livrée").length;
  const palettesPretes=DB.palettes.filter(p=>p.statut==="Prête à expédier").length, recolte=DB.recoltes.reduce((a,r)=>a+r.qte,0);
  const tt=DB.tri.reduce((a,t)=>({A:a.A+t.qA,B:a.B+t.qB,R:a.R+t.rebut}),{A:0,B:0,R:0}), triSum=tt.A+tt.B+tt.R, tauxPerte=triSum?tt.R/triSum*100:0;
  const alertes=DB.stocks.filter(s=>stockDispo(s.produit)<seuilOf(s)).length;
  const dests=Object.entries(sumBy(DB.expeditions,e=>e.destination,e=>e.poids)).sort((a,b)=>b[1]-a[1]), maxD=dests.length?dests[0][1]:1;
  return `
  ${head("Tableau de bord","Vue d'ensemble de l'activité de la Coopérative Agricole Atlas — "+new Date().toLocaleDateString(SETTINGS.lang==='ar'?'ar-MA-u-nu-latn':'fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}
  <div class="kpi-grid">
    <div class="kpi-card"><div class="label">Exploitations actives</div><div class="value">${activeExp}<span style="font-size:15px;color:var(--ink-400)"> / ${DB.exploitations.length}</span></div><div class="delta up">${totalSurface} ha sous serre</div></div>
    <div class="kpi-card"><div class="label">Volume récolté</div><div class="value">${(recolte/1000).toFixed(1)} t</div><div class="delta up">${DB.recoltes.length} récoltes enregistrées</div></div>
    <div class="kpi-card"><div class="label">Lots en cours</div><div class="value">${lotsEnCours}</div><div class="delta up">sur ${DB.lots.length} lots enregistrés</div></div>
    <div class="kpi-card"><div class="label">Stock physique</div><div class="value">${(stockTotal/1000).toFixed(1)} t</div><div class="delta ${alertes?'warn':'up'}">${alertes?alertes+' produit(s) sous le seuil':'Tous les seuils respectés'}</div></div>
    <div class="kpi-card"><div class="label">Commandes en cours</div><div class="value">${cmdEnCours}</div><div class="delta ${cmdAttente>1?'warn':'up'}">${cmdAttente} en attente de préparation</div></div>
    <div class="kpi-card"><div class="label">Expéditions</div><div class="value">${expRealisees}<span style="font-size:15px;color:var(--ink-400)"> livrées</span></div><div class="delta up">${expPrevues} en transit / planifiées</div></div>
    <div class="kpi-card"><div class="label">Taux de perte</div><div class="value">${tauxPerte.toFixed(1)}<span style="font-size:15px;color:var(--ink-400)"> %</span></div><div class="delta ${tauxPerte>8?'warn':'up'}">Rebut ${fmt(tt.R)} kg sur ${fmt(triSum)} kg triés</div></div>
    <div class="kpi-card"><div class="label">Palettes prêtes</div><div class="value">${palettesPretes}<span style="font-size:15px;color:var(--ink-400)"> / ${DB.palettes.length}</span></div><div class="delta up">Prêtes à expédier</div></div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Production par mois <span class="tag">tonnes récoltées</span></h3><div class="chart-box"><canvas id="chart-prod-mois"></canvas></div></div>
    <div class="card"><h3>Production par variété <span class="tag">cumul</span></h3><div class="chart-box"><canvas id="chart-prod-variete"></canvas></div></div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Production par exploitation</h3><div class="chart-box"><canvas id="chart-prod-exploit"></canvas></div></div>
    <div class="card">
      <h3>Expéditions par destination <span class="tag">${expRealisees} livrées / ${expPrevues} en cours</span></h3>
      <div style="display:flex;flex-direction:column;gap:14px;margin-top:6px;">
        ${dests.map(([d,kg])=>`<div><div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;"><b>${d}</b><span style="color:var(--ink-400)">${fmt(kg)} kg — ${DB.expeditions.filter(e=>e.destination===d).length} exp.</span></div><div class="stat-bar"><div style="width:${kg/maxD*100}%;background:var(--forest-600);"></div></div></div>`).join('')||'<div style="color:var(--ink-400);font-size:13px;">Aucune expédition.</div>'}
      </div>
    </div>
  </div>
  <div class="card">
    <h3>Lots récents <span class="tag" style="cursor:pointer" onclick="navigate('lots')">Voir tout →</span></h3>
    <div style="overflow-x:auto;">
    <table><thead><tr><th>Lot</th><th>Exploitation</th><th>Produit</th><th>Récolté le</th><th>Quantité initiale</th><th>Statut</th></tr></thead>
    <tbody>${DB.lots.slice(-5).reverse().map(l=>`<tr><td class="mono rowlink" style="cursor:pointer" onclick="navigate('tracabilite');document.getElementById('trace-input').value='${l.num}';lookupLot();">${l.num}</td><td>${exploName(l.exploit)}</td><td>${prodName(l.produit)}</td><td>${l.dateRecolte}</td><td>${fmt(l.qInit)} kg</td><td><span class="pill ${pillClass(l.statut)}">${l.statut}</span></td></tr>`).join('')}</tbody></table>
    </div>
  </div>`;
}
let chartsInit={};
function renderDashboardCharts(){
  const ym=['Jan','Fév','Mar','Avr','Mai','Jun','Juil','Aoû','Sep','Oct','Nov','Déc'], bm=sumBy(DB.recoltes,r=>r.date.slice(0,7),r=>r.qte), ks=Object.keys(bm).sort();
  mkChart('chart-prod-mois','line',{labels:ks.map(k=>ym[+k.slice(5,7)-1]),datasets:[{label:'Tonnes',data:ks.map(k=>+(bm[k]/1000).toFixed(1)),borderColor:'#2E6E4E',backgroundColor:'rgba(76,140,91,0.15)',fill:true,tension:0.35}]});
  mkChart('chart-prod-variete','doughnut',{labels:DB.produits.map(p=>p.nom),datasets:[{data:DB.produits.map(p=>DB.recoltes.filter(r=>r.produit===p.ref).reduce((a,r)=>a+r.qte,0)),backgroundColor:['#C6402A','#4C8C5B','#B9791F']}]});
  mkChart('chart-prod-exploit','bar',{labels:DB.exploitations.map(e=>e.nom.replace('Domaine ','')),datasets:[{label:'kg récoltés',data:DB.exploitations.map(e=>DB.recoltes.filter(r=>r.exploit===e.id).reduce((a,r)=>a+r.qte,0)),backgroundColor:'#1D4E38',borderRadius:4}]});
}
function mkChart(id,type,data){
  const el=document.getElementById(id); if(!el) return;
  if(chartsInit[id]) chartsInit[id].destroy();
  const dk=SETTINGS.theme==='dark'; Chart.defaults.color=dk?'#B7BDB1':'#4B5548';
  if(SETTINGS.lang==='ar'){ data.labels=(data.labels||[]).map(TR); data.datasets.forEach(d=>{ if(d.label) d.label=TR(d.label); }); }
  chartsInit[id]=new Chart(el,{type,data,options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:type==='doughnut',position:'bottom',labels:{boxWidth:10,font:{size:11}}}}, scales:type==='doughnut'?{}:{y:{beginAtZero:true,grid:{color:dk?'#2C3436':'#EEEBE1'}},x:{grid:{display:false}}}}});
}
