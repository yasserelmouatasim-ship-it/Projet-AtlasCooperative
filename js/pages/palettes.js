/* ---------- PALETTES ---------- */
function palettesHTML(){
  TABLE_REGISTRY['palettes']={
    key:'palettes', arr:DB.palettes, title:'une palette',
    cols:[
      {label:'N° Palette', render:r=>`<span class="mono">${r.num}</span>`},
      {label:'Lot', render:r=>`<span class="mono rowlink" style="cursor:pointer" onclick="navigate('tracabilite');document.getElementById('trace-input').value='${r.lot}';lookupLot();">${r.lot}</span>`},
      {label:'Commande', render:r=>r.commande?`<span class="mono">${r.commande}</span>`:'—'},
      {label:'Produit', render:r=>prodName(r.produit)},
      {label:'Quantité', render:r=>fmt(r.qte)+' kg'},
      {label:'Colis', render:r=>r.colis},
      {label:'Destination', render:r=>r.destination||'—'},
      {label:'Statut', render:r=>`<span class="pill ${pillClass(r.statut)}">${r.statut}</span>`},
      {label:'QR Code', render:r=>`<button class="btn btn-sm" onclick="showPaletteQR('${r.num}')">${ic('eye',13)} Voir</button>`},
    ],
    addFields:[
      {name:'lot',label:'Lot',type:'select',options:DB.lots.map(l=>({v:l.num,t:l.num}))},
      {name:'colis',label:'Nombre de colis (cartons)',type:'number'},
      {name:'destination',label:'Destination',type:'select',options:[{v:'',t:'—'},...DB.destinations.map(d=>({v:d,t:d}))]},
      {name:'statut',label:'Statut',type:'select',options:[{v:'En stock',t:'En stock'},{v:'Prête à expédier',t:'Prête à expédier'},{v:'Expédiée',t:'Expédiée'}]},
    ],
    onAdd:v=>{ const lot=DB.lots.find(l=>l.num===v.lot); return {num:'PAL-2026-'+String(Math.max(...DB.palettes.map(p=>+p.num.slice(-4)))+1).padStart(4,'0'), lot:v.lot, produit:lot?lot.produit:'', qte:Math.round(Number(v.colis)||0)*((prodOf(lot?lot.produit:'').poidsColis)||0), colis:Math.round(Number(v.colis)||0), poids:Math.round(Number(v.colis)||0)*((prodOf(lot?lot.produit:'').poidsColis)||0), commande:'', expedition:'', date:TODAY, destination:v.destination, statut:v.statut||'En stock'};}
  };
  PAGE_OF_TABLE['palettes']='palettes';
  return head("Palettes","Suivi des palettes constituées à partir des lots conditionnés.") + genericTable(TABLE_REGISTRY['palettes']);
}
function showPaletteQR(num){
  const p=DB.palettes.find(x=>x.num===num); if(!p) return;
  openModal(`
    <div class="modal-head"><h3>Palette <span class="mono">${p.num}</span></h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
    <div class="modal-body">
      <div class="qr-box"><div id="pal-qr-holder"></div><div style="font-size:11px;color:var(--ink-400);">Scanner pour retrouver la palette ${p.num}</div></div>
      <table style="width:100%;margin-top:14px;font-size:13px;">
        <tr><td style="color:var(--ink-600);padding:5px 0;">Lot</td><td style="text-align:right;font-weight:600;">${p.lot}</td></tr>
        <tr><td style="color:var(--ink-600);padding:5px 0;">Produit</td><td style="text-align:right;font-weight:600;">${prodName(p.produit)}</td></tr>
        <tr><td style="color:var(--ink-600);padding:5px 0;">Quantité</td><td style="text-align:right;font-weight:600;">${p.qte} kg — ${p.colis} colis</td></tr>
        <tr><td style="color:var(--ink-600);padding:5px 0;">Destination</td><td style="text-align:right;font-weight:600;">${p.destination||'—'}</td></tr>
        <tr><td style="color:var(--ink-600);padding:5px 0;">Statut</td><td style="text-align:right;"><span class="pill ${pillClass(p.statut)}">${p.statut}</span></td></tr>
      </table>
    </div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Fermer</button><button class="btn btn-forest" onclick="printPaletteSheet('${p.num}')">${ic('eye',14)} Imprimer la fiche</button></div>
  `);
  const holder=document.getElementById('pal-qr-holder');
  if(window.QRCode) new QRCode(holder, { text:num, width:120, height:120, colorDark:"#153A2B", colorLight:"#ffffff" });
}
function printPaletteSheet(num){
  const p=DB.palettes.find(x=>x.num===num); if(!p) return;
  const area=document.getElementById('print-area');
  area.innerHTML=`
    <div style="font-family:'Inter',sans-serif;max-width:680px;margin:0 auto;">
      <div style="display:flex;align-items:center;gap:10px;border-bottom:3px solid #1D4E38;padding-bottom:12px;margin-bottom:16px;">
        <div style="width:36px;height:36px;border-radius:9px;background:#C6402A;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;">A</div>
        <div><div style="font-size:20px;font-weight:700;">Atlas Gestion</div><div style="font-size:11px;color:#666;">Fiche palette — Coopérative Agricole Atlas (document de démonstration)</div></div>
      </div>
      <h2 style="margin:0 0 16px;">Palette ${p.num}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <tr><td style="padding:6px 0;color:#666;">Lot d'origine</td><td style="text-align:right;font-weight:600;">${p.lot}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Produit</td><td style="text-align:right;font-weight:600;">${prodName(p.produit)}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Quantité</td><td style="text-align:right;font-weight:600;">${p.qte} kg</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Colis</td><td style="text-align:right;font-weight:600;">${p.colis}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Destination</td><td style="text-align:right;font-weight:600;">${p.destination||'—'}</td></tr>
        <tr><td style="padding:6px 0;color:#666;">Statut</td><td style="text-align:right;font-weight:600;">${p.statut}</td></tr>
      </table>
      <div id="print-qr-holder" style="margin-top:20px;text-align:center;"></div>
      <p style="font-size:10px;color:#999;margin-top:24px;">Document généré automatiquement par Atlas Gestion — données de démonstration.</p>
    </div>`;
  const qrHolder=document.getElementById('print-qr-holder');
  if(window.QRCode) new QRCode(qrHolder, { text:num, width:110, height:110, colorDark:"#153A2B", colorLight:"#ffffff" });
  window.print();
}
