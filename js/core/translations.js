/* ===== ARABE COMPLET : moteur de traduction (dictionnaire + observateur DOM) ===== */
const AR={
"Coopérative Agricole Atlas":"تعاونية أطلس الفلاحية","Environnement de démonstration":"بيئة تجريبية",
"Identifiant":"المعرّف","Mot de passe":"كلمة المرور","Direction générale —":"المديرية العامة —",
"De la serre à l'expédition, chaque lot a une histoire.":"من البيت المغطى إلى الشحن، لكل دفعة حكاية.",
"Plateforme interne de gestion et de traçabilité pour la Coopérative Agricole Atlas — exploitations, production, stock et logistique réunis en un seul endroit.":"منصة داخلية للتدبير والتتبّع لتعاونية أطلس الفلاحية: المستثمرات والإنتاج والمخزون واللوجستيك في مكان واحد.",
"exploitations":"مستثمرات","sous serre":"تحت البيوت المغطاة","variétés suivies":"أصناف متتبَّعة",
"Environnement de démonstration — données fictives. Stage Technicien Génie Informatique, Universiapolis Agadir.":"بيئة تجريبية — بيانات وهمية. تدريب تقني في الهندسة المعلوماتية، يونيفرسيابوليس أكادير.",
"Administrateur":"مدير النظام","Responsable production":"مسؤول الإنتاج","Responsable stock / logistique":"مسؤول المخزون / اللوجستيك","Responsable commercial":"المسؤول التجاري","Consultation (lecture seule)":"استشارة (قراءة فقط)","Consultation":"استشارة","Responsable logistique":"مسؤول اللوجستيك",
"Notifications":"الإشعارات","Tout marquer comme lu":"تعليم الكل كمقروء","Aucun résultat pour":"لا توجد نتائج لـ","Lot —":"دفعة —","Client —":"عميل —","Commande —":"طلبية —","Exploitation —":"مستثمرة —","Palette —":"منصة —",
"Paramètres":"الإعدادات","Déconnexion":"تسجيل الخروج",
"Ajouter":"إضافة","Ajouter —":"إضافة —","Enregistrer":"حفظ","Annuler":"إلغاء","Fermer":"إغلاق","Voir":"عرض","Retracer":"تتبّع","Imprimer":"طباعة","Fiche traçabilité":"بطاقة التتبّع","Imprimer la fiche":"طباعة البطاقة","Exporter en JSON":"تصدير JSON","Importer":"استيراد","Tester le son":"اختبار الصوت","Tous les statuts":"كل الحالات","Aucune donnée. Cliquez sur « Ajouter » pour créer une entrée.":"لا توجد بيانات. اضغط «إضافة» لإنشاء سجل.",
"élément(s)":"عنصر","Élément ajouté avec succès.":"تمت الإضافة بنجاح.","Élément supprimé.":"تم الحذف.","Accès non autorisé pour ce rôle.":"غير مسموح لهذا الدور.","Supprimer cet élément ?":"هل تريد حذف هذا العنصر؟",
"Tableau de bord":"لوحة القيادة","Vue d'ensemble de l'activité de la Coopérative Agricole Atlas —":"نظرة عامة على نشاط تعاونية أطلس الفلاحية —",
"Exploitations actives":"مستثمرات نشطة","Volume récolté":"الحجم المحصود","Lots en cours":"دفعات جارية","Stock physique":"المخزون الفعلي","Commandes en cours":"طلبيات جارية","Expéditions":"الشحنات","Taux de perte":"نسبة الفقد","Palettes prêtes":"منصات جاهزة",
"récoltes enregistrées":"عمليات حصاد مسجلة","lots enregistrés":"دفعة مسجلة","sur":"من","produit(s) sous le seuil":"منتج(ات) دون الحد الأدنى","Tous les seuils respectés":"كل الحدود محترمة","en attente de préparation":"في انتظار التحضير","livrées":"مسلَّمة","en transit / planifiées":"في الطريق / مبرمجة","Rebut":"مرفوضات","triés":"مفروزة","Prêtes à expédier":"جاهزة للشحن",
"Production par mois":"الإنتاج الشهري","tonnes récoltées":"أطنان محصودة","Production par variété":"الإنتاج حسب الصنف","cumul":"المجموع","Production par exploitation":"الإنتاج حسب المستثمرة","Expéditions par destination":"الشحنات حسب الوجهة","en cours":"جارية","exp.":"شحنة","Aucune expédition.":"لا توجد شحنات.","Lots récents":"أحدث الدفعات","Voir tout →":"عرض الكل ←",
"Lot":"الدفعة","Lots":"الدفعات","Exploitation":"المستثمرة","Produit":"المنتج","Produits":"المنتجات","Récolté le":"تاريخ الحصاد","Quantité initiale":"الكمية الأولية","Statut":"الحالة","Date":"التاريخ","Quantité":"الكمية","Type":"النوع","Nom":"الاسم","ID":"المعرف",
"Active":"نشطة","Actif":"نشط","Valide":"صالحة","Livrée":"مسلَّمة","Expédiée":"مشحونة","Prête à expédier":"جاهزة للشحن","En stock":"في المخزون","Stocké":"مخزَّن","En pause":"متوقفة مؤقتاً","Bientôt expirée":"قريبة الانتهاء","En préparation":"قيد التحضير","Planifiée":"مبرمجة","Confirmée":"مؤكدة","Préparé":"محضَّر","En expédition":"قيد الشحن","Brouillon":"مسودة","Inactif":"غير نشط","Sorti":"خرج","Expirée":"منتهية","Annulée":"ملغاة","En tri":"قيد الفرز","En conditionnement":"قيد التعبئة","Réceptionné":"مستلَم","Prête":"جاهزة","En transit":"في الطريق","Partiellement expédié":"مشحون جزئياً","Expédié":"مشحون","Sous le seuil":"دون الحد الأدنى","Suffisant":"كافٍ",
"Exploitations":"المستثمرات","Gestion des domaines et parcelles de la coopérative —":"تدبير ضيعات وقطع التعاونية —","exploitations,":"مستثمرات،","ha au total.":"هكتار في المجموع.","Responsable":"المسؤول","Localisation":"الموقع","Superficie":"المساحة","Serres":"البيوت","Domaine":"ضيعة","Ait Baha":"آيت باها","Chtouka Ait Baha":"شتوكة آيت باها","Chtouka":"شتوكة","Biougra":"بيوكرى","Massa":"ماسة","Belfaa":"بلفاع","Ouled Teima":"أولاد تايمة","Aourir":"أورير","Drarga":"درارگة",
"une exploitation":"مستثمرة","Nom de l'exploitation":"اسم المستثمرة","Nombre de serres":"عدد البيوت","Superficie (ha)":"المساحة (هكتار)","Téléphone":"الهاتف","Email":"البريد الإلكتروني","Commune / douar":"الجماعة / الدوار",
"Catalogue produits":"كتالوج المنتجات","Variétés de tomates suivies par la coopérative et leurs caractéristiques de conditionnement.":"أصناف الطماطم التي تتبعها التعاونية وخصائص تعبئتها.","Réf.":"المرجع","Variété":"الصنف","Calibre":"العيار","Conditionnement":"التعبئة","Marque":"العلامة","un produit":"منتج","Nom du produit":"اسم المنتج","Unité":"الوحدة","Poids conditionnement":"وزن التعبئة","Type de conditionnement":"نوع التعبئة",
"Tomate cerise ronde":"طماطم كرزية مستديرة","Tomate ronde":"طماطم مستديرة","Baby Plum":"بيبي بلوم","Barquette":"علبة","Carton":"صندوق","Plateau":"طبق","Vrac":"سائبة","Carton de 12 barquettes de 250 g":"صندوق من 12 علبة (250 غ)","Carton de 5 kg":"صندوق 5 كغ",
"Récoltes":"الحصاد","Enregistrement des récoltes par exploitation — chaque récolte génère automatiquement un numéro de lot.":"تسجيل الحصاد حسب المستثمرة — كل حصاد يولّد رقم دفعة تلقائياً.","Nouvelle récolte":"حصاد جديد","récolte(s) enregistrée(s)":"حصاد مسجل","N° récolte":"رقم الحصاد","Serre / parcelle":"البيت / القطعة","Opérateur":"العامل","Lot généré":"الدفعة المولّدة","Remarques":"ملاحظات","Enregistrer et générer le lot":"حفظ وتوليد الدفعة","Un numéro de lot sera généré automatiquement à l'enregistrement":"سيتم توليد رقم الدفعة تلقائياً عند الحفظ",
"Vue d'ensemble de tous les lots de production, du champ à l'expédition.":"نظرة شاملة على كل دفعات الإنتاج، من الحقل إلى الشحن.","Qté initiale":"الكمية الأولية","Destination":"الوجهة","lot(s)":"دفعة",
"Traçabilité":"التتبع","Traçabilité des lots":"تتبع الدفعات","Retrouvez l'historique complet d'un lot, de l'exploitation jusqu'à l'expédition.":"اطلع على المسار الكامل لدفعة، من المستثمرة إلى الشحن.","Parcours du lot":"مسار الدفعة","Résumé du lot":"ملخص الدفعة","Exploitation d'origine":"المستثمرة الأصلية","Récolte":"الحصاد","Tri & calibrage":"الفرز والمعايرة","Stockage / chambre froide":"التخزين / الغرفة الباردة","Palettisation":"التنضيد على المنصات","Commande associée":"الطلبية المرتبطة","Expédition":"الشحن","En attente":"في الانتظار","Après tri":"بعد الفرز","Conditionnée":"معبَّأة","Statut actuel":"الحالة الحالية","Scanner pour ouvrir la fiche du lot":"امسح لفتح بطاقة الدفعة","Aucun lot trouvé pour":"لم يتم العثور على دفعة لـ",
"Résultats de tri par lot avec calcul automatique du rendement.":"نتائج الفرز لكل دفعة مع حساب المردودية تلقائياً.","Nouveau tri":"فرز جديد","Qualité A":"جودة A","Qualité B":"جودة B","Total trié":"المجموع المفروز","Total trié :":"المجموع المفروز :","Enregistrer un tri / calibrage":"تسجيل فرز / معايرة","Rendement (A+B / initial)":"المردودية (A+B / الأولي)","Quantité initiale (kg)":"الكمية الأولية (كغ)","Qualité A (kg)":"جودة A (كغ)","Qualité B (kg)":"جودة B (كغ)","Rebut (kg)":"مرفوضات (كغ)",
"Opérations de conditionnement par lot — le poids total est calculé automatiquement.":"عمليات التعبئة لكل دفعة — الوزن الإجمالي يُحسب تلقائياً.","Format":"الشكل","Poids unitaire":"الوزن الوحدوي","Poids unitaire (kg)":"الوزن الوحدوي (كغ)","Nb colis":"عدد الطرود","Nombre de colis":"عدد الطرود","Poids total":"الوزن الإجمالي","Nouvelle opération":"عملية جديدة","Poids total calculé :":"الوزن الإجمالي المحسوب :","Nouvelle opération de conditionnement":"عملية تعبئة جديدة",
"Stock":"المخزون","Stock = somme des mouvements (entrées conditionnement − sorties expédition). Seuil = ventes moyennes/jour (28 j) × jours de couverture.":"المخزون = مجموع الحركات (دخول التعبئة − خروج الشحن). الحد الأدنى = متوسط المبيعات اليومي (28 يوماً) × أيام التغطية.","Mouvement manuel":"حركة يدوية","Physique":"الفعلي","Réservé (palettes)":"محجوز (منصات)","Disponible":"المتاح","Seuil min.":"الحد الأدنى","Couverture":"التغطية","Niveau":"المستوى","Stock par produit":"المخزون حسب المنتج","Mouvements de stock":"حركات المخزون","40 derniers":"آخر 40","Utilisateur":"المستخدم","Motif":"السبب","Entrée":"دخول","Sortie":"خروج","Ajustement":"تعديل","dispo":"متاح","j de ventes":"أيام مبيعات","physique":"فعلي","Sous le seuil de":"دون الحد",
"Chambre froide":"الغرفة الباردة","Suivi des lots stockés en froid positif avant expédition.":"تتبع الدفعات المخزنة بالبرودة الموجبة قبل الشحن.","Capacité :":"السعة :","Donnée de démonstration":"بيانات تجريبية","occupés":"مشغولة","Température actuelle :":"الحرارة الحالية :","plage":"المجال","Température normale":"حرارة عادية","Température hors plage":"حرارة خارج المجال","Emplacement":"الموضع","Température":"الحرارة","une entrée en chambre froide":"دخول إلى الغرفة الباردة",
"Palettes":"المنصات","Suivi des palettes constituées à partir des lots conditionnés.":"تتبع المنصات المكوَّنة من الدفعات المعبأة.","N° Palette":"رقم المنصة","Commande":"الطلبية","Colis":"الطرود","QR Code":"رمز QR","une palette":"منصة",
"Clients":"العملاء","Portefeuille clients export — données fictives à des fins de démonstration.":"محفظة عملاء التصدير — بيانات وهمية لأغراض العرض.","Société":"الشركة","Pays":"البلد","Ville":"المدينة","Contact":"جهة الاتصال","Grossiste":"تاجر جملة","Importateur":"مستورد","Distributeur":"موزع","Client démo":"عميل تجريبي","Contact fictif":"جهة اتصال وهمية","un client":"عميل",
"France":"فرنسا","Espagne":"إسبانيا","Royaume-Uni":"المملكة المتحدة","Allemagne":"ألمانيا","Belgique":"بلجيكا","Pays-Bas":"هولندا","Moyen-Orient":"الشرق الأوسط","Afrique de l'Ouest":"غرب إفريقيا",
"Commandes":"الطلبيات","Suivi des commandes clients, du brouillon jusqu'à la livraison.":"تتبع طلبيات العملاء، من المسودة إلى التسليم.","Nouvelle commande":"طلبية جديدة","N° commande":"رقم الطلبية","Client":"العميل","Date souhaitée":"التاريخ المطلوب","Détail commande":"تفاصيل الطلبية","Ligne(s) de commande":"بنود الطلبية","Statut de la commande":"حالة الطلبية","Créer l'expédition":"إنشاء الشحنة","Créer (brouillon)":"إنشاء (مسودة)","colis":"طرد","pal.":"منصة","Prête à expédier":"جاهزة للشحن","à préparer":"للتحضير","Aucune commande.":"لا توجد طلبيات.",
"Organisation et suivi logistique des expéditions vers l'export.":"تنظيم وتتبع الشحنات الموجهة للتصدير.","N° expédition":"رقم الشحنة","Transporteur":"الناقل","Chargement":"التحميل","Livraison":"التسليم","Palettes / colis":"المنصات / الطرود","Poids net":"الوزن الصافي","Temp.":"الحرارة","Groupage frigorifique":"تجميع مبرّد","Porteur frigo 12 pal.":"شاحنة مبرّدة 12 منصة","Semi frigo 33 pal.":"نصف مقطورة مبرّدة 33 منصة",
"Destinations":"الوجهات","Pays et zones d'exportation suivis par la coopérative.":"البلدان ومناطق التصدير التي تتبعها التعاونية.","Ajouter une destination":"إضافة وجهة",
"Certifications":"الشهادات","Suivi des certifications qualité de l'exploitation.":"تتبع شهادات الجودة للمستثمرة.","certification(s) à surveiller":"شهادة(شهادات) للمراقبة","Certification":"الشهادة","Numéro":"الرقم","Obtention":"تاريخ الحصول","Expiration":"تاريخ الانتهاء","une certification":"شهادة",
"Rapports & statistiques":"التقارير والإحصائيات","Analyse de la production, du stock, des commandes et des expéditions.":"تحليل الإنتاج والمخزون والطلبيات والشحنات.","Production par jour":"الإنتاج اليومي","14 derniers jours de récolte":"آخر 14 يوم حصاد","Commandes par destination":"الطلبيات حسب الوجهة","Évolution du stock":"تطور المخزون","Expéditions par mois":"الشحنات الشهرية",
"Historique des actions":"سجل الإجراءات","Journal d'audit des modifications réalisées dans l'application.":"سجل تدقيق التعديلات المنجزة في التطبيق.","Action":"الإجراء","Avant":"قبل","Après":"بعد","Création commande":"إنشاء طلبية","Expédition planifiée":"شحنة مبرمجة","Expédition confirmée":"شحنة مؤكدة","Création conditionnement":"إنشاء تعبئة","Validation du tri":"اعتماد الفرز","Ajout utilisateur":"إضافة مستخدم","Modification du lot":"تعديل الدفعة",
"Utilisateurs & rôles":"المستخدمون والأدوار","Comptes internes et matrice des permissions par rôle.":"الحسابات الداخلية ومصفوفة الصلاحيات حسب الدور.","Rôle":"الدور","Matrice des permissions":"مصفوفة الصلاحيات","Module":"الوحدة","Récoltes / Lots":"الحصاد / الدفعات","Chambre froide / Palettes":"الغرفة الباردة / المنصات","Clients / Commandes":"العملاء / الطلبيات","Statistiques":"الإحصائيات","Administration":"الإدارة","Nom complet":"الاسم الكامل","un utilisateur":"مستخدم",
"Configuration générale de l'application — ces préférences sont enregistrées dans votre navigateur.":"الإعدادات العامة للتطبيق — تُحفظ هذه التفضيلات في متصفحك.","Informations de l'entreprise":"معلومات المؤسسة","Site de référence":"الموقع المرجعي","Zone de production":"منطقة الإنتاج","Apparence":"المظهر","Thème sombre":"الوضع الداكن","Activé":"مفعّل","Désactivé":"معطّل","Langue de l'interface":"لغة الواجهة","Sons de l'application":"أصوات التطبيق","Sons activés":"الأصوات مفعّلة","Volume":"مستوى الصوت","Seuil d'alerte stock (par défaut)":"حد تنبيه المخزون (افتراضي)","Unité de poids par défaut":"وحدة الوزن الافتراضية","Données":"البيانات",
"Interface complète en français et en arabe (mise en page de droite à gauche).":"واجهة كاملة بالفرنسية والعربية (تخطيط من اليمين إلى اليسار).",
"Stock":"المخزون","sous le seuil":"دون الحد الأدنى","disponibles":"متاح","seuil":"الحد الأدنى","Certification":"الشهادة","expirée":"منتهية","bientôt expirée":"تنتهي قريباً","Expirée depuis le":"منتهية منذ","Expire le":"تنتهي في","prête à expédier":"جاهزة للشحن","Livraison souhaitée le":"التسليم المطلوب في",
"Mouvement de stock manuel":"حركة مخزون يدوية","Palette":"منصة","Quantité (kg)":"الكمية (كغ)","Shaker":"شيكر","Kilogramme (kg)":"كيلوغرام (كغ)","Tonne (t)":"طن (ط)","Élément":"العنصر","Export des données de démonstration actuellement en mémoire (lots, stock, commandes…).":"تصدير البيانات التجريبية الموجودة حالياً في الذاكرة (دفعات، مخزون، طلبيات…).",
"kg":"كغ","ha":"هكتار","Jan":"يناير","Fév":"فبراير","Mar":"مارس","Avr":"أبريل","Mai":"ماي","Jun":"يونيو","Juil":"يوليوز","Aoû":"غشت","Sep":"شتنبر","Oct":"أكتوبر","Nov":"نونبر","Déc":"دجنبر","Tonnes":"أطنان","kg récoltés":"كغ محصودة","Nombre d'expéditions":"عدد الشحنات","RAS":"لا شيء يُذكر","Chaleur en fin de journée":"حرارة مرتفعة نهاية اليوم","Lot déclassé : coup de chaleur / calibre irrégulier":"دفعة مخفّضة الجودة: موجة حرارة / عيار غير منتظم",
"Toutes les notifications ont été marquées comme lues.":"تم تعليم كل الإشعارات كمقروءة.","Export JSON généré.":"تم إنشاء ملف JSON.","Une expédition existe déjà pour cette commande.":"توجد شحنة لهذه الطلبية مسبقاً."
};
const AR_RX=Object.keys(AR).filter(k=>k.length>=2).sort((a,b)=>b.length-a.length).map(k=>[new RegExp('(?<![\\p{L}\\p{N}])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','gu'),AR[k]]);
function TR(s){
  if(typeof s!=='string') return s; const t=s.trim();
  if(!t||!/\p{L}/u.test(t)) return s;
  if(AR[t]) return s.replace(t,AR[t]);
  let r=s; for(const [rx,v] of AR_RX) r=r.replace(rx,v); return r;
}
const ORIG=new WeakMap();
function trNode(n){
  if(n.nodeType===3){
    const p=n.parentNode; if(!p||/^(SCRIPT|STYLE|CANVAS)$/.test(p.nodeName)) return;
    if(!ORIG.has(n)) ORIG.set(n,n.nodeValue);
    const o=ORIG.get(n);
    if(p.nodeName==='OPTION'&&!p.hasAttribute('value')) p.setAttribute('value',o.trim());   /* la valeur logique reste en français */
    n.nodeValue=SETTINGS.lang==='ar'?TR(o):o; return;
  }
  if(n.nodeType!==1||/^(SCRIPT|STYLE|CANVAS)$/.test(n.nodeName)) return;
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT); let x; while((x=w.nextNode())) trNode(x);
  if(n.querySelectorAll) n.querySelectorAll('[placeholder]:not(#global-search)').forEach(e=>{ if(!e.dataset.ph) e.dataset.ph=e.placeholder; e.placeholder=SETTINGS.lang==='ar'?TR(e.dataset.ph):e.dataset.ph; });
}
function translateDoc(){ trNode(document.body); }
function initI18n(){
  new MutationObserver(ms=>{ if(SETTINGS.lang!=='ar') return; ms.forEach(m=>m.addedNodes.forEach(trNode)); }).observe(document.body,{childList:true,subtree:true});
  const cf=window.confirm.bind(window), pr=window.prompt.bind(window);
  window.confirm=m=>cf(SETTINGS.lang==='ar'?TR(m):m); window.prompt=m=>pr(SETTINGS.lang==='ar'?TR(m):m);
  translateDoc();
}
function quickTheme(){
  SETTINGS.theme=SETTINGS.theme==='dark'?'light':'dark'; applyTheme(); saveSettings();
  if(state.authed){ if(state.page==='parametres') refreshPage('parametres'); else navigate(state.page); }
}

/* ---------- TRADUCTION FR / AR (navigation et éléments de structure) ----------
   Remarque : cette version de démonstration traduit la navigation, l'en-tête et
   l'écran de connexion. Les tableaux de données restent en français. */
const I18N_SECTIONS_AR = { "Pilotage":"القيادة", "Production":"الإنتاج", "Stock & logistique":"المخزون واللوجستيك", "Commercial":"تجاري", "Qualité & pilotage":"الجودة والمتابعة", "Administration":"الإدارة" };
const I18N_NAV_AR = { dashboard:"لوحة القيادة", exploitations:"المستثمرات", produits:"المنتجات", recoltes:"الحصاد", lots:"الدفعات", tracabilite:"التتبع", tri:"الفرز والمعايرة", conditionnement:"التعبئة", stocks:"المخزون", "chambre-froide":"الغرفة الباردة", palettes:"المنصات", clients:"العملاء", commandes:"الطلبات", expeditions:"الشحنات", destinations:"الوجهات", certifications:"الشهادات", rapports:"التقارير والإحصائيات", historique:"سجل الإجراءات", utilisateurs:"المستخدمون والأدوار", parametres:"الإعدادات" };
function navLabel(key,fr){ return SETTINGS.lang==='ar' ? (I18N_NAV_AR[key]||fr) : fr; }
function secLabel(name){ return SETTINGS.lang==='ar' ? (I18N_SECTIONS_AR[name]||name) : name; }
function applyLanguage(){
  const isAr = SETTINGS.lang==='ar';
  document.documentElement.setAttribute('dir', isAr?'rtl':'ltr');
  document.documentElement.setAttribute('lang', isAr?'ar':'fr');
  document.body.classList.toggle('ar', isAr);
  // Écran de connexion
  const t=document.getElementById('login-title'); if(t) t.textContent = isAr?'تسجيل الدخول':'Connexion';
  const lead=document.getElementById('login-lead'); if(lead) lead.textContent = isAr?'اختر حساب تجريبي لاستكشاف التطبيق حسب صلاحيات الدور.':"Choisissez un profil de démonstration pour explorer l'application selon les droits d'accès.";
  const btnLabel=document.getElementById('login-btn-label'); if(btnLabel) btnLabel.textContent = loginBusy ? (isAr?'جارٍ الدخول…':'Connexion…') : (isAr?'دخول':'Se connecter');
  const pwt=document.getElementById('pw-toggle'); if(pwt){ const shown=document.getElementById('login-pass').type==='text'; pwt.setAttribute('aria-label', isAr ? (shown?'إخفاء كلمة المرور':'إظهار كلمة المرور') : (shown?'Masquer le mot de passe':'Afficher le mot de passe')); }
  renderLoginError();
  const search=document.getElementById('global-search'); if(search) search.placeholder = isAr?'ابحث عن دفعة أو عميل أو طلب…':'Rechercher un lot, un client, une commande…';
  const settingsBtn=document.getElementById('user-drop-settings'); if(settingsBtn) settingsBtn.textContent = (isAr?'⚙️ الإعدادات':'⚙️ Paramètres');
  const logoutBtn=document.getElementById('user-drop-logout'); if(logoutBtn) logoutBtn.textContent = (isAr?'↩ تسجيل الخروج':'↩ Déconnexion');
  if(state.authed){ buildSidebar(); document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.page===state.page)); }
}
