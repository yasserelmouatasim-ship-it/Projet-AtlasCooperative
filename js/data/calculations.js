/* ===== Valeurs dérivées (jamais saisies à la main) : stock = Σ mouvements, seuil = ventes moyennes × couverture ===== */
const TODAY='2026-09-23'; /* date du jour de la démo — en production : new Date().toISOString().slice(0,10) */
const fmt=n=>Number(n).toLocaleString('fr-FR');
function sumBy(arr,kf,vf){const o={};arr.forEach(x=>{const k=kf(x);o[k]=(o[k]||0)+vf(x);});return o;}
function certStatus(c){const d=(new Date(c.expiration)-new Date(TODAY))/864e5;return d<0?'Expirée':d<=90?'Bientôt expirée':'Valide';}
DB.certifications.forEach(c=>{c.statut=certStatus(c);});
function prodOf(ref){return DB.produits.find(p=>p.ref===ref)||{};}
function stockOf(ref){return Math.round(DB.mouvements.filter(m=>m.produit===ref).reduce((a,m)=>a+m.qte,0)*10)/10;}
function reserveOf(ref){return DB.palettes.filter(p=>p.produit===ref&&['Prête à expédier','En préparation'].includes(p.statut)).reduce((a,p)=>a+p.qte,0);}
function stockDispo(ref){return stockOf(ref)-reserveOf(ref);}
function avgDailyOut(ref){const t=new Date(TODAY),f=t-28*864e5;return DB.mouvements.filter(m=>m.produit===ref&&m.type==='Sortie'&&new Date(m.date)>f&&new Date(m.date)<=t).reduce((a,m)=>a-m.qte,0)/28;}
function seuilOf(s){const w=prodOf(s.produit).poidsColis||1;return Math.ceil(avgDailyOut(s.produit)*s.couvertureJours/w)*w;}
const READ_ALERTS=new Set();
function refreshAlerts(){
  const A=[];const add=(k,t,d,type)=>A.push({k,t,d,type,read:READ_ALERTS.has(k)});
  DB.stocks.forEach(s=>{const d=stockDispo(s.produit),sl=seuilOf(s);if(d<sl)add('stock:'+s.produit,'Stock '+prodName(s.produit)+' sous le seuil',fmt(d)+' kg disponibles, seuil '+fmt(sl)+' kg ('+s.couvertureJours+' j de ventes)','red');});
  DB.certifications.forEach(c=>{const st=certStatus(c);if(st==='Expirée')add('cert:'+c.nom,'Certification '+c.nom+' expirée','Expirée depuis le '+c.expiration,'red');else if(st==='Bientôt expirée')add('cert:'+c.nom,'Certification '+c.nom+' bientôt expirée','Expire le '+c.expiration,'amber');});
  DB.commandes.forEach(c=>{const kg=fmt(c.produits.reduce((a,p)=>a+p.qte,0));
    if(c.statut==='Prête')add('cmd:'+c.num,'Commande '+c.num+' prête à expédier',c.destination+' — '+kg+' kg','green');
    else if(c.statut==='Confirmée')add('cmd:'+c.num,'Commande '+c.num+' à préparer','Livraison souhaitée le '+c.dateSouhaite+' — '+kg+' kg','blue');});
  DB.notifications=A;renderNotifDrop();
}

function prodName(ref){const p=DB.produits.find(x=>x.ref===ref);return p?p.nom:ref;}
function exploName(id){const e=DB.exploitations.find(x=>x.id===id);return e?e.nom:id;}
function cliName(id){const c=DB.clients.find(x=>x.id===id);return c?c.nom:id;}
function pillClass(statut){
  const m={"Active":"green","Actif":"green","Valide":"green","Livrée":"green","Expédiée":"green","Prête à expédier":"green","En stock":"grey","Stocké":"grey",
  "En pause":"amber","Bientôt expirée":"amber","En préparation":"amber","Planifiée":"amber","Confirmée":"blue","Préparé":"blue","En expédition":"blue",
  "Brouillon":"grey","Prête":"green","En transit":"blue","Partiellement expédié":"blue","Inactif":"grey","Sorti":"grey","En cours":"amber",
  "Expirée":"red","Annulée":"red","En tri":"amber","En conditionnement":"blue","Réceptionné":"grey"};
  return m[statut]||"grey";
}
function toast(msg, kind){
  const w=document.getElementById('toast-wrap');
  const d=document.createElement('div');d.className='toast';d.textContent=msg;
  w.appendChild(d); setTimeout(()=>d.remove(),3200);
  if(kind==='error') SoundFX.error(); else SoundFX.success();
}
