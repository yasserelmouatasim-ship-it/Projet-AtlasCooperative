/* =========================================================
   AUTHENTIFICATION
   ---------------------------------------------------------
   Deux fournisseurs interchangeables (AUTH_CONFIG.mode) :

   • 'backend'   → VRAIE authentification (à utiliser en production).
                    Le mot de passe est vérifié par VOTRE serveur, qui
                    ouvre une session via un cookie HttpOnly + Secure.
                    Contrat d'API attendu : voir README ci-dessous.

   • 'local-dev' → mode de développement UNIQUEMENT, tant qu'aucun
                    backend n'existe. Aucun mot de passe en clair :
                    seules des empreintes salées PBKDF2-SHA256 sont
                    présentes. ⚠ Ce n'est PAS une sécurité réelle :
                    tout code exécuté côté navigateur peut être lu
                    ou contourné. Ne jamais l'utiliser avec des
                    données réelles.

   README — contrat de l'API backend (mode 'backend') :
     POST {baseUrl}/login    corps JSON {email, password}
        200 → {user:{email,name,role}, expiresAt?}  + cookie de session HttpOnly
        401 → {code:'INVALID_EMAIL'}  ou  {code:'INVALID_PASSWORD'}
        429 → trop de tentatives
     GET  {baseUrl}/session  200 → {user:{...}, expiresAt?}   401 → non connecté
     POST {baseUrl}/logout   204 (invalide la session côté serveur)
     Le champ `role` doit être l'une des clés de ROLES (admin, production,
     logistique, commercial, lecture). Toutes les autres routes de données
     (lots, stock, commandes…) doivent aussi vérifier la session côté serveur.
   ========================================================= */
const AUTH_CONFIG = {
  mode: 'local-dev',                    // ← passer à 'backend' quand l'API est prête
  backend: {
    baseUrl: '/api/auth',               // ← URL de votre API d'authentification
    timeoutMs: 8000,
  },
  sessionTtlMs: 8*60*60*1000,           // durée de session (8 h)
  maxAttempts: 5,                       // échecs consécutifs avant blocage temporaire
  lockoutMs: 30*1000,                   // durée du blocage (30 s) — confort UX, la vraie limitation doit être côté serveur
  // Simple aide à la saisie : cliquer sur un profil pré-remplit l'e-mail. Le rôle réel vient TOUJOURS du compte authentifié.
  demoProfiles: {
    admin:'n.lahoucine@demo.coopatlas.net',
    production:'h.idrissi@demo.coopatlas.net',
    logistique:'s.bouziane@demo.coopatlas.net',
    commercial:'k.elamrani@demo.coopatlas.net',
    lecture:'n.chafik@demo.coopatlas.net',
  },
};

/* Comptes du mode 'local-dev' — empreintes PBKDF2-SHA256 (150 000 itérations, sel aléatoire), jamais de mot de passe en clair.
   Pour générer une empreinte avec VOTRE mot de passe :
     python3 -c "import hashlib,os,base64,getpass;p=getpass.getpass().encode();s=os.urandom(16);print('pbkdf2\$sha256\$150000\$'+base64.b64encode(s).decode()+'\$'+base64.b64encode(hashlib.pbkdf2_hmac('sha256',p,s,150000,32)).decode())"  */
const LOCAL_DEV_ACCOUNTS = [
  { email:'n.lahoucine@demo.coopatlas.net', name:'Najifi Lahoucine — ناجيـفي لحسين', role:'admin',      pwd:'pbkdf2$sha256$150000$Zf+JEYbarRcKUz7uAJYbmQ==$5DAddPqlXC55LFG+5vDZi9Dfi65ZIf5ZpqOb2glJ0/I=' },
  { email:'h.idrissi@demo.coopatlas.net',    name:'Hassan Idrissi — حسن الإدريسي',            role:'production', pwd:'pbkdf2$sha256$150000$Cx7jJ5HD1vpxTAg+NbssNw==$xmlbMAmM8L/RssC89aoE3LbPIc8b5zaP/W1RzDfOC/g=' },
  { email:'s.bouziane@demo.coopatlas.net',   name:'Salma Bouziane — سلمى بوزيان',              role:'logistique', pwd:'pbkdf2$sha256$150000$QJta/MoD7AxSFS0qXfgx5w==$0Y1u3S5Wrs2gYGBqScfJqzlHbWj94dkQykYHyxhfoG4=' },
  { email:'k.elamrani@demo.coopatlas.net',   name:'Karim El Amrani — كريم العمراني',          role:'commercial', pwd:'pbkdf2$sha256$150000$wXfwzFohNJCCMAi7lCLarA==$Uy+ujBNDlCTCOCIPcg7QfvSdDjnNKb/ajuKtNkg37IA=' },
  { email:'n.chafik@demo.coopatlas.net',     name:'Nadia Chafik — نادية شفيق',                role:'lecture',    pwd:'pbkdf2$sha256$150000$KTo/48weeS9UxpLApge7+g==$enbpr0Tpgdykrow4MGW+ISpRub/UmvxD1JWXoVV9vjI=' },
];

const SESSION_KEY  = 'atlas-gestion-session';
const THROTTLE_KEY = 'atlas-gestion-auth-throttle';

class AuthError extends Error { constructor(code){ super(code); this.code=code; } }
const sleep = ms => new Promise(r=>setTimeout(r,ms));
function readJSON(k){ try{ return JSON.parse(sessionStorage.getItem(k)); }catch(e){ return null; } }
function writeJSON(k,v){ try{ sessionStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } }
function b64ToBytes(b64){ const s=atob(b64); const a=new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a; }

/* Vérification PBKDF2 (Web Crypto) avec comparaison à temps constant */
async function verifyPbkdf2(password, stored){
  const [scheme,,iter,saltB64,hashB64] = String(stored).split('$');
  if(scheme!=='pbkdf2') throw new AuthError('SERVER');
  if(!window.crypto || !crypto.subtle) throw new AuthError('INSECURE');   // nécessite HTTPS ou localhost
  const key  = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:b64ToBytes(saltB64), iterations:parseInt(iter,10)}, key, 256);
  const a=new Uint8Array(bits), b=b64ToBytes(hashB64);
  if(a.length!==b.length) return false;
  let diff=0; for(let i=0;i<a.length;i++) diff |= a[i]^b[i];
  return diff===0;
}
function publicUser(acc){ return { email:acc.email, name:acc.name, role:acc.role }; }

/* ---- Fournisseur 1 : développement local (sans backend) ---- */
const LocalDevProvider = {
  async login(email,password){
    await sleep(350);                                   // rend l'état de chargement visible et uniformise un peu les temps de réponse
    const acc = LOCAL_DEV_ACCOUNTS.find(a=>a.email===email);
    if(!acc) throw new AuthError('INVALID_EMAIL');
    if(!(await verifyPbkdf2(password, acc.pwd))) throw new AuthError('INVALID_PASSWORD');
    const exp = Date.now()+AUTH_CONFIG.sessionTtlMs;
    if(!writeJSON(SESSION_KEY,{email:acc.email,exp})) throw new AuthError('SERVER');
    return { user:publicUser(acc), expiresAt:exp };
  },
  _read(){
    const s=readJSON(SESSION_KEY);
    const acc = s && typeof s.email==='string' && typeof s.exp==='number' && s.exp>Date.now() ? LOCAL_DEV_ACCOUNTS.find(a=>a.email===s.email) : null;
    if(!acc){ try{ sessionStorage.removeItem(SESSION_KEY); }catch(e){} return null; }
    return { user:publicUser(acc), expiresAt:s.exp };        // le rôle est relu depuis la table des comptes, jamais depuis le stockage
  },
  async restore(){ return this._read(); },
  stillValid(){ return !!this._read(); },
  async logout(){ try{ sessionStorage.removeItem(SESSION_KEY); }catch(e){} },
};

/* ---- Fournisseur 2 : vrai backend (session par cookie HttpOnly) ---- */
const BackendProvider = {
  async _fetch(path, opts){
    const ctrl=new AbortController(); const timer=setTimeout(()=>ctrl.abort(), AUTH_CONFIG.backend.timeoutMs);
    try{
      return await fetch(AUTH_CONFIG.backend.baseUrl+path, Object.assign({
        credentials:'include', signal:ctrl.signal,
        headers:{'Content-Type':'application/json','Accept':'application/json'},
      }, opts));
    }catch(e){ throw new AuthError('NETWORK'); }
    finally{ clearTimeout(timer); }
  },
  _normalize(data){
    const u = data && data.user;
    if(!u || typeof u.email!=='string' || !ROLES[u.role]) throw new AuthError('SERVER');
    const exp = data.expiresAt ? new Date(data.expiresAt).getTime() : Date.now()+AUTH_CONFIG.sessionTtlMs;
    return { user:{email:u.email, name:u.name||u.email, role:u.role}, expiresAt:exp };
  },
  async login(email,password){
    const res = await this._fetch('/login',{method:'POST', body:JSON.stringify({email,password})});
    let data=null; try{ data=await res.json(); }catch(e){}
    if(res.ok) return this._normalize(data);
    if(res.status===429) throw new AuthError('LOCKED');
    if(res.status===400 || res.status===401 || res.status===403){
      const c = data && data.code;
      throw new AuthError(c==='INVALID_EMAIL'||c==='INVALID_PASSWORD' ? c : 'INVALID_CREDENTIALS');
    }
    throw new AuthError('SERVER');
  },
  async restore(){
    try{
      const res = await this._fetch('/session',{method:'GET'});
      if(!res.ok) return null;
      return this._normalize(await res.json());
    }catch(e){ return null; }
  },
  stillValid(){ return true; },                          // le serveur reste l'autorité : chaque appel API renverra 401 si la session est finie
  async logout(){ try{ await this._fetch('/logout',{method:'POST'}); }catch(e){} },
};

const Auth = {
  expiresAt:0,
  get provider(){ return AUTH_CONFIG.mode==='backend' ? BackendProvider : LocalDevProvider; },
  async login(email,password){ const r=await this.provider.login(email,password); this.expiresAt=r.expiresAt; return r.user; },
  async restore(){ const r=await this.provider.restore(); if(!r) return null; this.expiresAt=r.expiresAt; return r.user; },
  stillValid(){ return Date.now()<this.expiresAt && this.provider.stillValid(); },
  async logout(){ this.expiresAt=0; await this.provider.logout(); },
};
