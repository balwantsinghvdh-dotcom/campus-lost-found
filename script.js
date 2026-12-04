const starterItems = [
 {id:1,type:"lost",category:"Electronics",name:"Wireless earbuds case",description:"A small white charging case, possibly left near the library study tables.",location:"Central Library",date:"2026-12-02",contact:"Visit the student help desk",emoji:"🎧",tone:""},
 {id:2,type:"found",category:"Accessories",name:"Blue water bottle",description:"Reusable blue bottle with a silver cap. Found after the afternoon lecture.",location:"Block B — Room 204",date:"2026-12-03",contact:"Ask at the department office",emoji:"🧴",tone:"v2"},
 {id:3,type:"lost",category:"Books & Notes",name:"Data Mining notebook",description:"Spiral notebook with handwritten class notes. Name may be written inside.",location:"Computer Lab",date:"2026-12-01",contact:"Contact the campus help desk",emoji:"📓",tone:"v3"},
 {id:4,type:"found",category:"Keys & Cards",name:"Set of two keys",description:"Two keys on a simple metal keyring. Found near the main entrance.",location:"Main Entrance",date:"2026-12-04",contact:"Collect from reception",emoji:"🔑",tone:"v4"},
 {id:5,type:"lost",category:"Accessories",name:"Black card holder",description:"Slim black card holder. Please let us know if you spot it.",location:"Cafeteria",date:"2026-11-30",contact:"Ask at the student help desk",emoji:"👛",tone:"v4"},
 {id:6,type:"found",category:"Electronics",name:"Phone charger",description:"White charging adapter and cable, found plugged in near a classroom.",location:"Academic Block",date:"2026-12-02",contact:"Visit the reception desk",emoji:"🔌",tone:"v2"},
 {id:7,type:"lost",category:"Electronics",name:"Silver USB drive",description:"Small silver USB drive. Important coursework files may be on it.",location:"Seminar Hall",date:"2026-11-29",contact:"Contact the campus help desk",emoji:"💾",tone:""},
 {id:8,type:"found",category:"Books & Notes",name:"Paperback textbook",description:"A well-kept textbook left on a bench outside the lecture hall.",location:"Lecture Hall 1",date:"2026-12-03",contact:"Ask at the department office",emoji:"📚",tone:"v3"}
];
const STORE="campusfind_reports_v1";
let activeType="all", searchTerm="", activeCategory="all";
const readItems=()=>{try{return [...JSON.parse(localStorage.getItem(STORE)||"[]"),...starterItems]}catch{return starterItems}};
const dateLabel=d=>{if(!d)return "Date not provided";const x=new Date(d+"T00:00:00");return x.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})};
function renderItems(){
 const all=readItems();
 const items=all.filter(x=>(activeType==="all"||x.type===activeType)&&(activeCategory==="all"||x.category===activeCategory)&&(`${x.name} ${x.description} ${x.location} ${x.category}`).toLowerCase().includes(searchTerm.toLowerCase()));
 document.getElementById("itemGrid").innerHTML=items.map(x=>`<article class="item-card" data-id="${x.id}" tabindex="0" role="button" aria-label="View ${escapeHtml(x.name)}"><div class="item-visual ${x.tone||""}"><span class="status ${x.type}">${x.type==="lost"?"LOST ITEM":"FOUND ITEM"}</span>${x.emoji||"📦"}</div><div class="item-body"><div class="item-category">${escapeHtml(x.category)}</div><h3>${escapeHtml(x.name)}</h3><div class="item-meta"><span>⌖ ${escapeHtml(x.location)}</span><span>${dateLabel(x.date)}</span></div><div class="card-foot"><span>View details</span><b>Details →</b></div></div></article>`).join("");
 document.getElementById("emptyState").classList.toggle("hidden",items.length>0);
 document.getElementById("totalCount").textContent=String(all.length).padStart(2,"0");
 document.getElementById("lostCount").textContent=String(all.filter(x=>x.type==="lost").length).padStart(2,"0");
 document.getElementById("foundCount").textContent=String(all.filter(x=>x.type==="found").length).padStart(2,"0");
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function clearFilters(){activeType="all";activeCategory="all";searchTerm="";document.getElementById("heroSearch").value="";document.getElementById("categoryFilter").value="all";document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));renderItems();}
document.getElementById("filterTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;activeType=b.dataset.filter;document.querySelectorAll("#filterTabs button").forEach(x=>x.classList.toggle("active",x===b));renderItems();});
document.getElementById("categoryFilter").addEventListener("change",e=>{activeCategory=e.target.value;renderItems();});
document.getElementById("searchButton").addEventListener("click",()=>{searchTerm=document.getElementById("heroSearch").value.trim();activeType=document.getElementById("heroType").value;document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeType));renderItems();document.getElementById("browse").scrollIntoView({behavior:"smooth"});});
document.getElementById("heroSearch").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchButton").click();});
document.getElementById("itemGrid").addEventListener("click",e=>{const card=e.target.closest(".item-card");if(card)showDetails(card.dataset.id);});
document.getElementById("itemGrid").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches(".item-card")){e.preventDefault();showDetails(e.target.dataset.id);}});
function showDetails(id){const x=readItems().find(i=>String(i.id)===String(id));if(!x)return;document.getElementById("modalContent").innerHTML=`<div class="eyebrow">${x.type==="lost"?"LOST ITEM":"FOUND ITEM"} · ${escapeHtml(x.category)}</div><h3 id="modalTitle">${escapeHtml(x.name)}</h3><p>${escapeHtml(x.description)}</p><div class="modal-details"><div><span>Location</span><b>${escapeHtml(x.location)}</b></div><div><span>Date</span><b>${dateLabel(x.date)}</b></div><div><span>Contact / collection</span><b>${escapeHtml(x.contact)}</b></div><div><span>Listing type</span><b>${x.type==="lost"?"Lost":"Found"}</b></div></div><p><b>Safety tip:</b> Verify ownership before handing over an item. Meet in a public campus location.</p>`;document.getElementById("itemModal").classList.remove("hidden");}
document.getElementById("itemModal").addEventListener("click",e=>{if(e.target.hasAttribute("data-close"))document.getElementById("itemModal").classList.add("hidden");});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.getElementById("itemModal").classList.add("hidden");});
document.getElementById("reportForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());
 const reports=JSON.parse(localStorage.getItem(STORE)||"[]");
 reports.unshift({...data,id:"u"+Date.now(),emoji:({Electronics:"🎧",Accessories:"🎒","Books & Notes":"📚","Keys & Cards":"🔑",Other:"📦"})[data.category],tone:"v2"});
 try{localStorage.setItem(STORE,JSON.stringify(reports));}catch{document.getElementById("formMessage").textContent="Your browser storage is full. Please remove some saved site data and try again.";document.getElementById("formMessage").classList.remove("hidden");return;}
 e.target.reset();document.getElementById("formMessage").textContent="Your report has been added to this browser's CampusFind board. Thank you for helping the community!";document.getElementById("formMessage").classList.remove("hidden");renderItems();document.getElementById("browse").scrollIntoView({behavior:"smooth"});
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));
document.querySelectorAll("#navLinks a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelector('input[name="date"]').value=new Date().toISOString().slice(0,10);
renderItems();
