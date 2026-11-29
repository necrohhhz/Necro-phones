const $ = s => document.querySelector(s);
let phones = [], filtered = [], visible = 16, selected = [];
const money = n => n == null ? "Preço não informado" : new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(n);
const categoryNames = {gaming:"Gaming",flagship:"Top de linha",premium:"Premium",midrange:"Intermediário",budget:"Econômico"};
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2200)}
function escapeHTML(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function init(){
  try{const r=await fetch("data/phones.json");if(!r.ok)throw Error("HTTP "+r.status);phones=await r.json()}catch(e){$("#phoneGrid").innerHTML='<p class="error">Não foi possível carregar data/phones.json. Confira se os arquivos foram enviados ao GitHub.</p>';return}
  $("#totalPhones").textContent=phones.length+"+";$("#year").textContent=new Date().getFullYear();
  const brands=[...new Set(phones.map(p=>p.brand))].sort();$("#brandFilter").innerHTML='<option value="">Todas as marcas</option>'+brands.map(b=>`<option>${escapeHTML(b)}</option>`).join("");
  applyFilters();renderCompare();
}
function applyFilters(){
  const q=$("#searchInput").value.trim().toLowerCase(),brand=$("#brandFilter").value,cat=$("#categoryFilter").value,chip=$("#chipFilter").value.toLowerCase(),max=+$("#priceRange").value,sort=$("#sortFilter").value;
  filtered=phones.filter(p=>(!q||[p.name,p.brand,p.chipset].join(" ").toLowerCase().includes(q))&&(!brand||p.brand===brand)&&(!cat||p.category===cat)&&(!chip||p.chipset.toLowerCase().includes(chip))&&(p.price==null||p.price<=max));
  filtered.sort((a,b)=>sort==="brand"?a.brand.localeCompare(b.brand):sort==="score"?(b.score??-1)-(a.score??-1):sort==="price"?(a.price??Infinity)-(b.price??Infinity):a.name.localeCompare(b.name));
  visible=16;render();
}
function render(){
  $("#resultCount").textContent=filtered.length;$("#shownCount").textContent=Math.min(visible,filtered.length);
  $("#phoneGrid").innerHTML=filtered.slice(0,visible).map(p=>`<article class="phone-card">
    <div class="phone-top"><span class="brand-chip">${escapeHTML(p.brand)}</span><button class="compare-check ${selected.includes(p.id)?"selected":""}" data-compare="${p.id}">${selected.includes(p.id)?"✓ Selecionado":"+ Comparar"}</button></div>
    <div class="device-art"><div class="mini-phone"></div><span class="device-label">NECRO DEVICE INDEX</span></div>
    <h3>${escapeHTML(p.name)}</h3><div class="chipset">${escapeHTML(p.chipset)}</div>
    <div class="spec-row"><span class="spec-pill">${categoryNames[p.category]||p.category}</span><span class="spec-pill">${p.refreshRate?p.refreshRate+" Hz":"Tela n/d"}</span><span class="spec-pill">${p.ram?p.ram+" GB RAM":"RAM n/d"}</span></div>
    <div class="card-bottom"><span class="price ${p.price==null?"na":""}">${money(p.price)}</span><button class="details-btn" data-detail="${p.id}">VER FICHA ↗</button></div>
  </article>`).join("");
  $("#emptyState").hidden=filtered.length>0;$("#loadMore").hidden=visible>=filtered.length;
}
function toggleCompare(id){if(selected.includes(id))selected=selected.filter(x=>x!==id);else if(selected.length>=3){toast("Você pode comparar até 3 aparelhos.");return}else selected.push(id);$("#compareCount").textContent=selected.length;render();renderCompare()}
function renderCompare(){
 const box=$("#compareBox"),items=selected.map(id=>phones.find(p=>p.id===id)).filter(Boolean);
 if(!items.length){box.innerHTML='<div class="compare-empty"><span>⇄</span><b>NENHUM APARELHO SELECIONADO</b><small>Use “Comparar” nos cards acima para começar.</small></div>';return}
 const rows=[["Marca",p=>p.brand],["Processador",p=>p.chipset],["Categoria",p=>categoryNames[p.category]],["Preço indicado",p=>money(p.price)],["RAM",p=>p.ram?p.ram+" GB":"Não informado"],["Armazenamento",p=>p.storage||"Não informado"],["Tela",p=>p.display||"Não informado"],["Taxa de atualização",p=>p.refreshRate?p.refreshRate+" Hz":"Não informado"],["Bateria",p=>p.battery||"Não informado"],["Nota NECRO",p=>p.score??"Não avaliado"]];
 box.innerHTML=`<table class="compare-table"><thead><tr><th>ESPECIFICAÇÃO</th>${items.map(p=>`<th>${escapeHTML(p.name)} <button data-remove="${p.id}">×</button></th>`).join("")}</tr></thead><tbody>${rows.map(([label,fn])=>`<tr><td>${label}</td>${items.map(p=>`<td>${escapeHTML(fn(p))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function openDetails(id){
 const p=phones.find(x=>x.id===id);if(!p)return;
 const specs=[["Marca",p.brand],["Processador",p.chipset],["Categoria",categoryNames[p.category]],["Preço indicativo",money(p.price)],["Memória RAM",p.ram?p.ram+" GB":null],["Armazenamento",p.storage],["Tela",p.display],["Atualização",p.refreshRate?p.refreshRate+" Hz":null],["Bateria",p.battery],["Sistema",p.os],["Nota NECRO",p.score]];
 const games=[["Free Fire",p.gaming.freeFire],["PUBG Mobile",p.gaming.pubg],["COD Mobile",p.gaming.codMobile],["Genshin Impact",p.gaming.genshin],["Fortnite",p.gaming.fortnite]];
 $("#modalContent").innerHTML=`<div class="eyebrow">NECRO DEVICE PROFILE / ${escapeHTML(p.brand)}</div><h2>${escapeHTML(p.name)}</h2><p>${escapeHTML(p.notes||"Informações técnicas do aparelho.")}</p><div class="modal-section">ESPECIFICAÇÕES PRINCIPAIS</div><div class="modal-grid">${specs.map(([k,v])=>`<div class="modal-spec"><small>${k.toUpperCase()}</small><b>${escapeHTML(v??"Não informado")}</b></div>`).join("")}</div><div class="modal-section">DESEMPENHO EM JOGOS</div><div class="fps-grid">${games.map(([k,v])=>`<div class="fps-item"><span>${k}</span><b>${v?escapeHTML(v)+" FPS":"Sem benchmark verificado"}</b></div>`).join("")}</div><p>FPS depende da versão do jogo, qualidade gráfica, temperatura e atualização do sistema. Só preencha estes campos com testes confiáveis da variante exata.</p><div class="modal-section">FONTE E ATUALIZAÇÃO</div><p>Fonte: ${escapeHTML(p.source||"Não cadastrada")}<br>Preço atualizado: ${escapeHTML(p.priceUpdated||"Não informado")}</p>`;
 $("#modalBackdrop").hidden=false;
}
$("#phoneGrid").addEventListener("click",e=>{const c=e.target.closest("[data-compare]"),d=e.target.closest("[data-detail]");if(c)toggleCompare(c.dataset.compare);if(d)openDetails(d.dataset.detail)});
$("#compareBox").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b)toggleCompare(b.dataset.remove)});
["searchInput","brandFilter","sortFilter","categoryFilter","chipFilter"].forEach(id=>$("#"+id).addEventListener(id==="searchInput"||id==="chipFilter"?"input":"change",applyFilters));
$("#priceRange").addEventListener("input",()=>{$("#priceLabel").textContent="US$ "+Number($("#priceRange").value).toLocaleString("en-US");applyFilters()});
document.querySelectorAll(".category-card").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".category-card").forEach(x=>x.classList.remove("active"));b.classList.add("active");$("#categoryFilter").value=b.dataset.category==="all"?"":b.dataset.category;applyFilters();$("#explorar").scrollIntoView({behavior:"smooth"})}));
$("#filterToggle").addEventListener("click",()=>$("#filterPanel").classList.toggle("open"));
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#brandFilter").value="";$("#sortFilter").value="name";$("#categoryFilter").value="";$("#chipFilter").value="";$("#priceRange").value=2000;$("#priceLabel").textContent="US$ 2.000";document.querySelectorAll(".category-card").forEach(x=>x.classList.toggle("active",x.dataset.category==="all"));applyFilters()});
$("#loadMore").addEventListener("click",()=>{visible+=16;render()});
$("#modalClose").addEventListener("click",()=>$("#modalBackdrop").hidden=true);
$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")e.currentTarget.hidden=true});
$("#themeBtn").addEventListener("click",()=>document.body.classList.toggle("light-mode"));
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape")$("#modalBackdrop").hidden=true});
init();
