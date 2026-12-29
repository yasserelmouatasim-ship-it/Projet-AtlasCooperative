/* ---------- TRAÇABILITÉ ---------- */
function tracabiliteHTML(){
  return head("Traçabilité des lots","Retrouvez l'historique complet d'un lot, de l'exploitation jusqu'à l'expédition.") +
  `<div class="lookup-bar">
    <input id="trace-input" placeholder="Saisir un numéro de lot — ex : LOT-2026-00041" list="lot-list">
    <datalist id="lot-list">${DB.lots.map(l=>`<option value="${l.num}">`).join('')}</datalist>
    <button class="btn btn-forest" onclick="lookupLot()">${ic('route',14)} Retracer</button>
  </div>
  <div id="trace-result"></div>`;
}
function lookupLot(){
  const num=document.getElementById('trace-input').value.trim();
  const l=DB.lots.find(x=>x.num.toLowerCase()===num.toLowerCase());
  const box=document.getElementById('trace-result');
  if(!l){ box.innerHTML=`<div class="card" style="text-align:center;color:var(--ink-400);padding:40px;">Aucun lot trouvé pour « ${num} ». Vérifiez le numéro (ex : LOT-2026-00041).</div>`; return; }
  const recolte=DB.recoltes.find(r=>r.lot===l.num);
  const triOp=DB.tri.find(t=>t.lot===l.num);
  const cond=DB.conditionnement.find(c=>c.lot===l.num);
  const cf=DB.chambreFroide.find(c=>c.lot===l.num);
  const pals=DB.palettes.filter(p=>p.lot===l.num); const pal=pals[0];
  const cmds=[...new Set(pals.map(p=>p.commande).filter(Boolean))];
  const exps=[...new Set(pals.map(p=>p.expedition).filter(Boolean))].map(n=>DB.expeditions.find(e=>e.num===n)).filter(Boolean);
  const cmd=cmds.length?DB.commandes.find(c=>c.num===cmds[0]):null; const exp=exps[0];

  const steps=[
    {done:true, title:"Exploitation d'origine", d:`${exploName(l.exploit)} — ${l.parcelle}`, meta:exploName(l.exploit)},
    {done:!!recolte, title:"Récolte", d:recolte?`${recolte.qte} kg de ${prodName(l.produit)} récoltés par ${recolte.operateur}`:'En attente', meta:recolte?recolte.date:''},
    {done:!!triOp, title:"Tri & calibrage", d:triOp?`Qualité A : ${triOp.qA} kg · Qualité B : ${triOp.qB} kg · Rebut : ${triOp.rebut} kg`:'En attente', meta:triOp?triOp.date:''},
    {done:!!cond, title:"Conditionnement", d:cond?`${cond.nbColis} colis (${cond.format}) — ${cond.poidsTotal} kg — marque ${cond.marque}`:'En attente', meta:cond?cond.date:''},
    {done:!!cf, title:"Stockage / chambre froide", d:cf?`${cf.qte} kg — ${cf.emplacement} — ${cf.temp}`:'En attente', meta:cf?cf.entree:''},
    {done:!!pal, title:"Palettisation", d:pal?`${pals.length} palette(s) — ${pals.reduce((a,p)=>a+p.colis,0)} colis — ${fmt(pals.reduce((a,p)=>a+p.poids,0))} kg`:'En attente', meta:pal?pals.map(p=>p.num).join(', '):''},
    {done:!!cmd, title:"Commande associée", d:cmds.length?cmds.map(n=>{const c=DB.commandes.find(x=>x.num===n);return n+' — '+cliName(c.client);}).join(' ; '):'En attente', meta:cmd?cmd.statut:''},
    {done:!!exp, title:"Expédition", d:exps.length?exps.map(e=>`${e.num} — ${e.transporteur} — vers ${e.destination} (${e.temp})`).join(' ; '):'En attente', meta:exp?exp.statut:''},
  ];
  document.getElementById('trace-result').innerHTML=`
  <div class="grid-2">
    <div class="card">
      <h3>Parcours du lot <span class="mono tag">${l.num}</span></h3>
      <div class="timeline">
        ${steps.map(s=>`<div class="t-step ${s.done?'':'pending'}"><div class="t-node">${s.done?'✓':'…'}</div><div class="t-content"><div class="tt">${s.title}</div><div class="td-">${s.d}</div><div class="meta">${s.meta}</div></div></div>`).join('')}
      </div>
    </div>
    <div class="card">
      <h3>Résumé du lot</h3>
      <table style="font-size:13px;">
        <tr><td style="color:var(--ink-600);padding:6px 0;">Produit</td><td style="text-align:right;font-weight:600;">${prodName(l.produit)}</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Quantité initiale</td><td style="text-align:right;font-weight:600;">${l.qInit} kg</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Après tri</td><td style="text-align:right;font-weight:600;">${l.qTri||0} kg</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Conditionnée</td><td style="text-align:right;font-weight:600;">${l.qCond||0} kg</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">En stock</td><td style="text-align:right;font-weight:600;">${l.qStock||0} kg</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Expédiée</td><td style="text-align:right;font-weight:600;">${l.qExp||0} kg</td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Statut actuel</td><td style="text-align:right;"><span class="pill ${pillClass(l.statut)}">${l.statut}</span></td></tr>
        <tr><td style="color:var(--ink-600);padding:6px 0;">Taux de perte</td><td style="text-align:right;font-weight:600;color:${triOp && triOp.rebut/(triOp.qA+triOp.qB+triOp.rebut)*100>12?'var(--tomato-600)':'var(--forest-800)'}">${triOp?((triOp.rebut/(triOp.qA+triOp.qB+triOp.rebut))*100).toFixed(1)+' %':'—'}</td></tr>
      </table>
      <div class="qr-box" style="margin-top:14px;">
        <div id="lot-qr-holder"></div>
        <div style="font-size:11px;color:var(--ink-400);text-align:center;">Scanner pour ouvrir la fiche du lot ${l.num}</div>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button class="btn" style="flex:1;" onclick="generateTraceabilityDoc('${l.num}')">${ic('package',14)} Fiche traçabilité</button>
        <button class="btn btn-forest" style="flex:1;" onclick="printLotSheet('${l.num}')">${ic('eye',14)} Imprimer</button>
      </div>
    </div>
  </div>`;
  renderLotQR(l.num);
}
function renderLotQR(num){
  const holder=document.getElementById('lot-qr-holder');
  if(!holder) return;
  holder.innerHTML='';
  if(window.QRCode){
    new QRCode(holder, { text: num, width:120, height:120, colorDark:"#153A2B", colorLight:"#ffffff" });
  } else {
    holder.innerHTML=`<div style="font-size:11px;color:var(--ink-400);">QR indisponible hors connexion</div>`;
  }
}
function generateTraceabilityDoc(num){ toast(`Fiche de traçabilité pour ${num} générée (aperçu de démonstration).`); }
function printLotSheet(num){
  const l=DB.lots.find(x=>x.num===num); if(!l) return;
  const recolte=DB.recoltes.find(r=>r.lot===num);
  const triOp=DB.tri.find(t=>t.lot===num);
  const cond=DB.conditionnement.find(c=>c.lot===num);
  const pal=DB.palettes.filter(p=>p.lot===num).map(p=>p.num).join(', ')||null;
  const area=document.getElementById('print-area');
  area.innerHTML=`
    <div style="font-family:'Inter',sans-serif;max-width:680px;margin:0 auto;">
      <div style="display:flex;align-items:center;gap:10px;border-bottom:3px solid #1D4E38;padding-bottom:12px;margin-bottom:16px;">
        <div style="width:36px;height:36px;border-radius:9px;background:#C6402A;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;">A</div>
        <div><div style="font-size:20px;font-weight:700;">Atlas Gestion</div><div style="font-size:11px;color:#666;">Fiche de traçabilité — Coopérative Agricole Atlas (document de démonstration)</div></div>
      </div>
      <h2 style="margin:0 0 4px;">Lot ${l.num}</h2>
      <p style="color:#666;font-size:12px;margin:0 0 16px;">Généré le ${new Date().toLocaleDateString('fr-FR')}</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <tr><td style="padding:6px 0;color:#666;">Produit</td><td style="text-align:right;font-weight:600;">${prodName(l.produit)}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Exploitation</td><td style="text-align:right;font-weight:600;">${exploName(l.exploit)} — ${l.parcelle}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Date de récolte</td><td style="text-align:right;font-weight:600;">${l.dateRecolte}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Opérateur récolte</td><td style="text-align:right;font-weight:600;">${recolte?recolte.operateur:'—'}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Quantité initiale</td><td style="text-align:right;font-weight:600;">${l.qInit} kg</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Tri — Qualité A / B / Rebut</td><td style="text-align:right;font-weight:600;">${triOp?`${triOp.qA} / ${triOp.qB} / ${triOp.rebut} kg`:'—'}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Conditionnement</td><td style="text-align:right;font-weight:600;">${cond?`${cond.nbColis} colis (${cond.format}) — ${cond.poidsTotal} kg`:'—'}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Palette</td><td style="text-align:right;font-weight:600;">${pal||'—'}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Statut actuel</td><td style="text-align:right;font-weight:600;">${l.statut}</td></tr>
      </table>
      <div id="print-qr-holder" style="margin-top:20px;text-align:center;"></div>
      <p style="font-size:10px;color:#999;margin-top:24px;">Document généré automatiquement par Atlas Gestion — données de démonstration. Stage Technicien Génie Informatique, Universiapolis Agadir.</p>
    </div>`;
  const qrHolder=document.getElementById('print-qr-holder');
  if(window.QRCode) new QRCode(qrHolder, { text:num, width:110, height:110, colorDark:"#153A2B", colorLight:"#ffffff" });
  window.print();
}
