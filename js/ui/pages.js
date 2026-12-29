/* =========================================================
   CONSTRUCTION DES PAGES
   ========================================================= */
function buildPages(){
  const root=document.getElementById('pages');
  root.innerHTML = NAV.flatMap(s=>s.items).map(i=>`<div class="page" id="page-${i.key}">${pageHTML(i.key)}</div>`).join('');
}

function pageHTML(key){
  switch(key){
    case 'dashboard': return dashboardHTML();
    case 'exploitations': return exploitationsHTML();
    case 'produits': return produitsHTML();
    case 'recoltes': return recoltesHTML();
    case 'lots': return lotsHTML();
    case 'tracabilite': return tracabiliteHTML();
    case 'tri': return triHTML();
    case 'conditionnement': return conditionnementHTML();
    case 'stocks': return stocksHTML();
    case 'chambre-froide': return chambreFroideHTML();
    case 'palettes': return palettesHTML();
    case 'clients': return clientsHTML();
    case 'commandes': return commandesHTML();
    case 'expeditions': return expeditionsHTML();
    case 'destinations': return destinationsHTML();
    case 'certifications': return certificationsHTML();
    case 'rapports': return rapportsHTML();
    case 'historique': return historiqueHTML();
    case 'utilisateurs': return utilisateursHTML();
    case 'parametres': return parametresHTML();
    default: return `<div class="card">Page introuvable.</div>`;
  }
}

function head(title, sub, actions=''){
  return `<div class="page-head"><div><h1>${title}</h1><p>${sub}</p></div><div style="display:flex;gap:8px;">${actions}</div></div>`;
}
