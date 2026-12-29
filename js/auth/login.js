/* ---- Limitation des tentatives (confort côté client) ---- */
function lockRemaining(){ const t=readJSON(THROTTLE_KEY); return t && t.until>Date.now() ? Math.ceil((t.until-Date.now())/1000) : 0; }
function registerFailure(){
  const t=readJSON(THROTTLE_KEY)||{count:0};
  if(t.until && t.until<=Date.now()){ t.count=0; delete t.until; }
  t.count=(t.count||0)+1;
  if(t.count>=AUTH_CONFIG.maxAttempts){ t.until=Date.now()+AUTH_CONFIG.lockoutMs; t.count=0; }
  writeJSON(THROTTLE_KEY,t);
}
function registerSuccess(){ try{ sessionStorage.removeItem(THROTTLE_KEY); }catch(e){} }

/* ---- Messages ---- */
const AUTH_MSG = {
  fr:{
    EMPTY:'Veuillez remplir tous les champs.',
    INVALID_EMAIL:'Adresse e-mail incorrecte.',
    INVALID_PASSWORD:'Mot de passe incorrect.',
    INVALID_CREDENTIALS:'Identifiants incorrects.',
    LOCKED:p=>`Trop de tentatives. Réessayez dans ${p.s||30} s.`,
    NETWORK:"Serveur d'authentification injoignable. Vérifiez votre connexion.",
    INSECURE:"Connexion sécurisée requise (HTTPS ou localhost) pour vérifier le mot de passe.",
    SERVER:'Erreur du serveur. Veuillez réessayer plus tard.',
    EXPIRED:'Votre session a expiré. Veuillez vous reconnecter.',
  },
  ar:{
    EMPTY:'يرجى ملء جميع الحقول.',
    INVALID_EMAIL:'عنوان البريد الإلكتروني غير صحيح.',
    INVALID_PASSWORD:'كلمة المرور غير صحيحة.',
    INVALID_CREDENTIALS:'بيانات الدخول غير صحيحة.',
    LOCKED:p=>`محاولات كثيرة. أعد المحاولة بعد ${p.s||30} ثانية.`,
    NETWORK:'تعذّر الاتصال بخادم المصادقة. تحقق من اتصالك.',
    INSECURE:'يلزم اتصال آمن (HTTPS أو localhost) للتحقق من كلمة المرور.',
    SERVER:'خطأ في الخادم. يرجى المحاولة لاحقاً.',
    EXPIRED:'انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.',
  },
};
let loginBusy=false;
let loginErr=null;
function authMsg(code,params){
  const dict = AUTH_MSG[SETTINGS.lang==='ar'?'ar':'fr'];
  const m = dict[code] || dict.SERVER;
  return typeof m==='function' ? m(params||{}) : m;
}
function renderLoginError(){
  const box=document.getElementById('login-error'); if(!box) return;
  if(!loginErr){ box.classList.remove('show'); box.textContent=''; return; }
  box.textContent = authMsg(loginErr.code, loginErr.params);
  box.classList.add('show');
}
function showLoginError(code,params,invalidIds){
  loginErr={code,params};
  renderLoginError();
  (invalidIds||[]).forEach(id=>{ const el=document.getElementById(id); if(el){ el.classList.add('invalid'); el.setAttribute('aria-invalid','true'); } });
}
function clearLoginError(){
  loginErr=null; renderLoginError();
  ['login-user','login-pass'].forEach(id=>{ const el=document.getElementById(id); if(el){ el.classList.remove('invalid'); el.removeAttribute('aria-invalid'); } });
}

/* ---- Afficher / masquer le mot de passe ---- */
function togglePasswordVisibility(){
  const inp=document.getElementById('login-pass'), btn=document.getElementById('pw-toggle'), eye=document.getElementById('pw-eye');
  const show = inp.type==='password';
  inp.type = show ? 'text' : 'password';
  btn.setAttribute('aria-pressed', show ? 'true':'false');
  eye.innerHTML = show
    ? '<path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.6 8.4 2 12 2 12s4 7 10 7c1.6 0 3.1-.4 4.4-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'
    : '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>';
  applyLanguage();
  inp.focus();
}

/* ---- État de chargement : bloque champs + bouton pendant la vérification ---- */
function setLoginBusy(busy){
  loginBusy=busy;
  Array.from(document.getElementById('login-form').elements).forEach(el=>{ el.disabled=busy; });
  const btn=document.getElementById('login-btn');
  btn.classList.toggle('is-loading',busy);
  btn.setAttribute('aria-busy', busy?'true':'false');
  applyLanguage();
}

/* ---- Soumission du formulaire ---- */
async function doLogin(e){
  if(e) e.preventDefault();
  if(loginBusy) return;                                              // empêche les clics / envois multiples
  clearLoginError();
  const email = document.getElementById('login-user').value.trim().toLowerCase();
  const password = document.getElementById('login-pass').value;
  if(!email || !password){
    showLoginError('EMPTY',null,[!email?'login-user':null, !password?'login-pass':null].filter(Boolean));
    SoundFX.error();
    (email ? document.getElementById('login-pass') : document.getElementById('login-user')).focus();
    return;
  }
  const lock = lockRemaining();
  if(lock){ showLoginError('LOCKED',{s:lock}); SoundFX.error(); return; }

  let focusId=null;
  setLoginBusy(true);
  try{
    const user = await Auth.login(email,password);                   // ← vérification réelle auprès du fournisseur d'authentification
    registerSuccess();
    document.getElementById('login-pass').value='';
    enterApp(user);
    SoundFX.success();
  }catch(err){
    const code = err instanceof AuthError ? err.code : 'SERVER';
    if(code==='INVALID_EMAIL' || code==='INVALID_PASSWORD' || code==='INVALID_CREDENTIALS') registerFailure();
    const invalid = code==='INVALID_EMAIL' ? ['login-user'] : code==='INVALID_PASSWORD' ? ['login-pass'] : code==='INVALID_CREDENTIALS' ? ['login-user','login-pass'] : [];
    showLoginError(code, code==='LOCKED'?{s:Math.ceil(AUTH_CONFIG.lockoutMs/1000)}:null, invalid);
    if(code==='INVALID_PASSWORD'){ document.getElementById('login-pass').value=''; focusId='login-pass'; }
    else if(code==='INVALID_EMAIL') focusId='login-user';
    SoundFX.error();
  }finally{
    setLoginBusy(false);
    if(focusId && !state.authed) document.getElementById(focusId).focus();
  }
}
