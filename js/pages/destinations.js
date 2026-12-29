/* ---------- DESTINATIONS ---------- */
function destinationsHTML(){
  return head("Destinations","Pays et zones d'exportation suivis par la coopérative.",
    `<button class="btn btn-forest" onclick="addDestination()">${ic('plus',14)} Ajouter une destination</button>`) +
    `<div class="chip-list">${DB.destinations.map((d,i)=>`<span class="c">${ic('pin',13)} ${d} <button class="btn-ghost" style="border:none;background:none;color:var(--tomato-600);padding:0;" onclick="DB.destinations.splice(${i},1);refreshPage('destinations')">${ic('x',13)}</button></span>`).join('')}</div>`;
}
function addDestination(){
  const n=prompt("Nom de la nouvelle destination :");
  if(n){ DB.destinations.push(n); refreshPage('destinations'); toast("Destination ajoutée."); }
}
