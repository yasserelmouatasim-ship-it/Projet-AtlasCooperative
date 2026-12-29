/* ---------- DÉMARRAGE : restauration éventuelle d'une session VALIDE, sinon écran de connexion ---------- */
(async function bootAuth(){
  try{
    const user = await Auth.restore();
    if(user) enterApp(user);
  }catch(e){ /* pas de session → écran de connexion */ }
  finally{ document.documentElement.classList.remove('auth-pending'); initI18n(); }
})();
