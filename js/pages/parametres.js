/* ---------- PARAMÈTRES ---------- */
function parametresHTML(){
  return head("Paramètres","Configuration générale de l'application — ces préférences sont enregistrées dans votre navigateur.") +
  `<div class="grid-2">
    <div class="card"><h3>Informations de l'entreprise</h3>
      <div class="field"><label>Nom</label><input value="Coopérative Agricole Atlas" disabled></div>
      <div class="field"><label>Site de référence</label><input value="www.coopatlas.net" disabled></div>
      <div class="field"><label>Zone de production</label><input value="Souss-Massa, Maroc" disabled></div>
    </div>
    <div class="card"><h3>Apparence</h3>
      <div class="field">
        <label>Thème sombre</label>
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="toggle-switch no-sound ${SETTINGS.theme==='dark'?'on':''}" id="theme-toggle" onclick="toggleTheme()"></button>
          <span style="font-size:12.5px;color:var(--ink-600);">${SETTINGS.theme==='dark'?'Activé':'Désactivé'}</span>
        </div>
      </div>
      <div class="field"><label>Langue de l'interface</label>
        <select id="lang-select" onchange="setLanguage(this.value)">
          <option value="fr" ${SETTINGS.lang==='fr'?'selected':''}>Français</option>
          <option value="ar" ${SETTINGS.lang==='ar'?'selected':''}>العربية</option>
        </select>
      </div>
      <p style="font-size:11.5px;color:var(--ink-400);margin:4px 0 0;">Interface complète en français et en arabe (mise en page de droite à gauche).</p>
    </div>
  </div>
  <div class="grid-2">
    <div class="card"><h3>Sons de l'application</h3>
      <div class="field">
        <label>Sons activés</label>
        <div style="display:flex;align-items:center;gap:10px;">
          <button class="toggle-switch no-sound ${SETTINGS.soundOn?'on':''}" id="sound-toggle" onclick="toggleSound()"></button>
          <span style="font-size:12.5px;color:var(--ink-600);">${SETTINGS.soundOn?'Activé':'Désactivé'}</span>
        </div>
      </div>
      <div class="field"><label>Volume — ${SETTINGS.volume}%</label>
        <input type="range" class="slider no-sound" min="0" max="100" value="${SETTINGS.volume}" oninput="setVolume(this.value)">
      </div>
      <button class="btn" onclick="SoundFX.notify();toast('Aperçu du son de notification joué.')">${ic('eye',14)} Tester le son</button>
      <p style="font-size:11px;color:var(--ink-400);margin-top:10px;">Si le navigateur bloque l'audio automatique, les sons resteront silencieux tant qu'aucune interaction n'a eu lieu sur la page — c'est normal et sans impact sur le fonctionnement de l'application.</p>
    </div>
    <div class="card"><h3>Notifications</h3>
      <div class="field"><label>Seuil d'alerte stock (par défaut)</label><input type="number" value="500"></div>
      <div class="field"><label>Unité de poids par défaut</label><select><option>Kilogramme (kg)</option><option>Tonne (t)</option></select></div>
      <button class="btn btn-forest" onclick="toast('Paramètres enregistrés (démonstration).')">Enregistrer</button>
    </div>
  </div>
  <div class="card"><h3>Données</h3>
    <p style="font-size:12.5px;color:var(--ink-600);margin-top:0;">Export des données de démonstration actuellement en mémoire (lots, stock, commandes…).</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn" onclick="exportData()">${ic('box',14)} Exporter en JSON</button>
      <button class="btn" onclick="toast('Import de données — fonctionnalité de démonstration.')">${ic('layers',14)} Importer</button>
    </div>
  </div>`;
}
function toggleTheme(){
  SETTINGS.theme = SETTINGS.theme==='dark' ? 'light' : 'dark';
  applyTheme(); saveSettings(); refreshPage('parametres');
  toast('Thème '+(SETTINGS.theme==='dark'?'sombre':'clair')+' activé.');
}
function toggleSound(){
  SETTINGS.soundOn = !SETTINGS.soundOn;
  saveSettings(); refreshPage('parametres');
  if(SETTINGS.soundOn) SoundFX.click();
}
function setVolume(v){
  SETTINGS.volume=Number(v); saveSettings();
  const label=document.querySelector('#page-parametres .field label');
}
function setLanguage(v){
  SETTINGS.lang=v; saveSettings(); applyLanguage();
  if(state.authed){ buildPages(); refreshAlerts(); navigate(state.page); }
  translateDoc();
  toast(v==='ar'?'العربية مفعّلة':'Français activé');
}
function exportData(){
  try{
    const blob=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='atlas-gestion-donnees-demo.json'; a.click();
    toast('Export JSON généré.');
  }catch(e){ toast('Export impossible dans cet environnement.','error'); }
}
