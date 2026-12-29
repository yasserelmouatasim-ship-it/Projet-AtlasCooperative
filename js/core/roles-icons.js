/* =========================================================
   ATLAS GESTION — Prototype de démonstration front-end
   Toutes les données ci-dessous sont FICTIVES (stage technicien)
   ========================================================= */

/* ---------- RÔLES ---------- */
const ROLES = {
  admin:      { label:"Administrateur",        color:"forest" , pages:"ALL" },
  production: { label:"Responsable production", color:"moss", pages:["dashboard","exploitations","produits","recoltes","lots","tracabilite","tri","conditionnement","rapports"] },
  logistique: { label:"Responsable stock / logistique", color:"amber", pages:["dashboard","stocks","chambre-froide","palettes","commandes","expeditions","rapports"] },
  commercial: { label:"Responsable commercial", color:"tomato", pages:["dashboard","clients","commandes","produits","destinations","expeditions","rapports"] },
  lecture:    { label:"Consultation (lecture seule)", color:"grey", pages:["dashboard","exploitations","produits","recoltes","lots","tracabilite","stocks","commandes","expeditions","rapports"] },
};

const NAV = [
  { sec:"Pilotage", items:[
    {key:"dashboard", label:"Tableau de bord", icon:"grid"} ]},
  { sec:"Production", items:[
    {key:"exploitations", label:"Exploitations", icon:"leaf"},
    {key:"produits", label:"Produits", icon:"box"},
    {key:"recoltes", label:"Récoltes", icon:"sun"},
    {key:"lots", label:"Lots", icon:"tag"},
    {key:"tracabilite", label:"Traçabilité", icon:"route"},
    {key:"tri", label:"Tri & calibrage", icon:"filter"},
    {key:"conditionnement", label:"Conditionnement", icon:"package"} ]},
  { sec:"Stock & logistique", items:[
    {key:"stocks", label:"Stock", icon:"layers"},
    {key:"chambre-froide", label:"Chambre froide", icon:"snow"},
    {key:"palettes", label:"Palettes", icon:"grid2"} ]},
  { sec:"Commercial", items:[
    {key:"clients", label:"Clients", icon:"users"},
    {key:"commandes", label:"Commandes", icon:"cart"},
    {key:"expeditions", label:"Expéditions", icon:"truck"},
    {key:"destinations", label:"Destinations", icon:"pin"} ]},
  { sec:"Qualité & pilotage", items:[
    {key:"certifications", label:"Certifications", icon:"shield"},
    {key:"rapports", label:"Rapports & statistiques", icon:"chart"},
    {key:"historique", label:"Historique des actions", icon:"clock"} ]},
  { sec:"Administration", items:[
    {key:"utilisateurs", label:"Utilisateurs & rôles", icon:"user"},
    {key:"parametres", label:"Paramètres", icon:"cog"} ]},
];

const ICONS = {
  grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
  leaf:'<path d="M5 21c9-1 14-6 14-15-9 0-14 5-14 15z"/><path d="M5 21c0-6 3-9 8-11"/>',
  box:'<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  tag:'<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  route:'<circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M6 16.8V13a4 4 0 0 1 4-4h4a4 4 0 0 0 4-4"/>',
  filter:'<path d="M4 4h16l-6 8v6l-4 2v-8z"/>',
  package:'<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>',
  snow:'<path d="M12 2v20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/>',
  grid2:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  users:'<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="8.5" r="2.6"/><path d="M16 14.2c2.6.4 4.5 2.4 4.5 5.3"/>',
  cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h2l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 7H6"/>',
  truck:'<path d="M2 8h11v8H2zM13 11h4l4 3v2h-8z"/><circle cx="6.5" cy="18.5" r="1.6"/><circle cx="16.5" cy="18.5" r="1.6"/>',
  pin:'<path d="M12 21s7-6.4 7-12a7 7 0 1 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/>',
  shield:'<path d="M12 2l8 3.5v6c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5v-6z"/><path d="M8.5 12l2.3 2.4L16 9.3"/>',
  chart:'<path d="M4 20V10M11 20V4M18 20v-7"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  user:'<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7"/>',
  cog:'<circle cx="12" cy="12" r="3"/><path d="M19.4 13.5a1.7 1.7 0 0 0 .34 1.9l.06.06a2 2 0 1 1-2.9 2.9l-.06-.06a1.7 1.7 0 0 0-1.9-.34 1.7 1.7 0 0 0-1 1.6V20a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.34l-.06.06a2 2 0 1 1-2.9-2.9l.06-.06a1.7 1.7 0 0 0 .34-1.9 1.7 1.7 0 0 0-1.6-1H4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.34-1.9l-.06-.06a2 2 0 1 1 2.9-2.9l.06.06a1.7 1.7 0 0 0 1.9.34H10a1.7 1.7 0 0 0 1-1.6V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.34l.06-.06a2 2 0 1 1 2.9 2.9l-.06.06a1.7 1.7 0 0 0-.34 1.9V10a1.7 1.7 0 0 0 1.6 1H20a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1z"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  x:'<path d="M18 6L6 18M6 6l12 12"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
};
function ic(name,size=16){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`;}
