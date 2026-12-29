/* =========================================================
   MOTEUR GÉNÉRIQUE DE TABLE (CRUD léger, en mémoire)
   ========================================================= */
function genericTable(cfg){
  // cfg: {key, arr, cols:[{label,render:(row)=>str}], addFields:[{name,label,type,options}], onAdd:(vals)=>rowObj, idField}
  const rows = cfg.arr;
  const bodyRows = rows.length ? rows.map((r,idx)=>`<tr>${cfg.cols.map(c=>`<td>${c.render(r,idx)}</td>`).join('')}<td style="text-align:right;white-space:nowrap;">
      <button class="btn btn-ghost btn-sm" onclick="deleteRow('${cfg.key}',${idx})" title="Supprimer">${ic('trash',14)}</button>
    </td></tr>`).join('') : `<tr class="empty-row"><td colspan="${cfg.cols.length+1}">Aucune donnée. Cliquez sur « Ajouter » pour créer une entrée.</td></tr>`;
  return `<div class="table-wrap">
    <div class="table-toolbar">
      <div class="filter-row"><span style="font-size:12.5px;color:var(--ink-600);font-weight:600;">${rows.length} élément(s)</span></div>
      <button class="btn btn-forest btn-sm" onclick="openAddModal('${cfg.key}')">${ic('plus',14)} Ajouter</button>
    </div>
    <div style="overflow-x:auto;"><table><thead><tr>${cfg.cols.map(c=>`<th>${c.label}</th>`).join('')}<th></th></tr></thead>
    <tbody>${bodyRows}</tbody></table></div>
  </div>`;
}
const TABLE_REGISTRY={};
function deleteRow(key, idx){
  if(!confirm("Supprimer cet élément ?")) return;
  TABLE_REGISTRY[key].arr.splice(idx,1);
  refreshPage(key);
  toast("Élément supprimé.");
}
function openAddModal(key){
  const cfg=TABLE_REGISTRY[key];
  const fieldsHtml=cfg.addFields.map(f=>{
    if(f.type==='select'){
      return `<div class="field ${f.full?'full':''}"><label>${f.label}</label><select id="af-${key}-${f.name}">${f.options.map(o=>`<option value="${o.v}">${o.t}</option>`).join('')}</select></div>`;
    }
    return `<div class="field ${f.full?'full':''}"><label>${f.label}</label><input type="${f.type||'text'}" id="af-${key}-${f.name}" placeholder="${f.ph||''}"></div>`;
  }).join('');
  openModal(`
    <div class="modal-head"><h3>Ajouter — ${cfg.title}</h3><button class="close-x" onclick="closeModal()">${ic('x',18)}</button></div>
    <div class="modal-body"><div class="form-grid">${fieldsHtml}</div></div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Annuler</button><button class="btn btn-forest" onclick="submitAddModal('${key}')">Enregistrer</button></div>
  `);
}
function submitAddModal(key){
  const cfg=TABLE_REGISTRY[key];
  const vals={};
  cfg.addFields.forEach(f=>{ vals[f.name]=document.getElementById(`af-${key}-${f.name}`).value; });
  const row=cfg.onAdd(vals);
  cfg.arr.push(row);
  closeModal();
  refreshPage(key);
  toast("Élément ajouté avec succès.");
}
function refreshPage(key){
  if(state.authed) refreshAlerts();
  const pageKey = PAGE_OF_TABLE[key] || key;
  const el=document.getElementById('page-'+pageKey);
  if(el){ el.innerHTML = pageHTML(pageKey); }
  if(pageKey==='dashboard') renderDashboardCharts();
  if(pageKey==='rapports') renderRapportsCharts();
}
const PAGE_OF_TABLE={};
