/* `authed` reste false tant que le serveur (ou le fournisseur d'authentification) n'a pas validé les identifiants. */
let state = { role:null, page:'dashboard', authed:false, user:null };

/* ---------- PARAMÈTRES PERSISTANTS (thème, son, langue) ---------- */
const SETTINGS_KEY='atlas-gestion-settings';
function loadSettings(){
  try{
    const raw=localStorage.getItem(SETTINGS_KEY);
    if(raw) return Object.assign({theme:'light',soundOn:true,volume:60,lang:'fr'}, JSON.parse(raw));
  }catch(e){}
  return {theme:'light',soundOn:true,volume:60,lang:'fr'};
}
function saveSettings(){ try{ localStorage.setItem(SETTINGS_KEY, JSON.stringify(SETTINGS)); }catch(e){} }
const SETTINGS = loadSettings();
function applyTheme(){
  document.documentElement.setAttribute('data-theme', SETTINGS.theme==='dark'?'dark':'light');
}
applyTheme();
