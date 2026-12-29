const cards=[...document.querySelectorAll(".project-card")],filters=[...document.querySelectorAll(".filter")],search=document.getElementById("search"),count=document.getElementById("count"),empty=document.getElementById("emptyState");let activeFilter="all";
function updateGallery(){const term=search.value.trim().toLowerCase();let visible=0;document.querySelectorAll(".project-card").forEach(card=>{const ok=(activeFilter==="all"||card.dataset.category===activeFilter)&&(!term||(card.dataset.search+" "+card.innerText).toLowerCase().includes(term));card.hidden=!ok;if(ok)visible++});count.textContent=String(visible).padStart(2,"0");empty.hidden=visible!==0}
filters.forEach(b=>b.addEventListener("click",()=>{filters.forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;updateGallery()}));search.addEventListener("input",updateGallery);
const year=new Date().getFullYear();document.getElementById("year").textContent=year;document.getElementById("yearFooter").textContent=year;
const lightbox=document.getElementById("lightbox"),lbImage=document.getElementById("lightboxImage");
function bindPreview(btn){btn.addEventListener("click",()=>{lbImage.style.backgroundImage=btn.dataset.image?`url("${btn.dataset.image}")`:"none";document.getElementById("lightboxTitle").textContent=btn.dataset.title;document.getElementById("lightboxSubtitle").textContent=btn.dataset.subtitle;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")})}
document.querySelectorAll(".project-open").forEach(bindPreview);
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true")}document.getElementById("lightboxClose").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
const copyBtn=document.getElementById("copyDiscord");copyBtn.addEventListener("click",async()=>{const username=document.querySelector(".discord-line strong").textContent;const feedback=document.getElementById("copyFeedback");try{await navigator.clipboard.writeText(username);feedback.textContent="COPIED"}catch{feedback.textContent=username}});
function configured(){return window.SUPABASE_CONFIG&&window.SUPABASE_CONFIG.url.startsWith("https://")&&window.SUPABASE_CONFIG.anonKey&&!window.SUPABASE_CONFIG.anonKey.includes("YOUR_")}
async function loadPortfolio(){if(!configured()||!window.supabase)return;const db=window.supabase.createClient(window.SUPABASE_CONFIG.url,window.SUPABASE_CONFIG.anonKey);
 const {data:settings}=await db.from("site_settings").select("*").eq("id",1).maybeSingle();
 if(settings){const pill=document.getElementById("commissionPill"),label=document.getElementById("commissionText");const open=settings.commission_status!=="closed";pill.classList.toggle("closed",!open);label.textContent=open?"COMMISSIONS OPEN":"COMMISSIONS CLOSED";if(settings.background_url){document.querySelector(".custom-background").style.backgroundImage=`url("${settings.background_url}")`}
  const about=document.querySelector(".about-text .lead");if(settings.bio)about.textContent=settings.bio;const aboutBody=document.querySelector(".about-text p:not(.lead)");if(settings.about_text)aboutBody.textContent=settings.about_text;
  const discord=document.querySelector(".discord-line strong");if(settings.discord_username)discord.textContent=settings.discord_username;
  const links=[settings.guns_url,settings.discord_url,settings.roblox_url];document.querySelectorAll(".contact-card").forEach((a,i)=>{if(links[i])a.href=links[i]});
  const tagline=document.querySelector(".tagline");if(settings.tagline)tagline.textContent=settings.tagline;
 }
 const {data:projects,error}=await db.from("projects").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:false});
 if(error||!projects||!projects.length)return;
 const grid=document.getElementById("projectGrid");grid.innerHTML="";
 projects.forEach((item,i)=>{const category=(item.category||"other").toLowerCase();const card=document.createElement("article");card.className="project-card";card.dataset.category=category;card.dataset.search=[item.title,item.game,item.description,category].join(" ").toLowerCase();
  const btn=document.createElement("button");btn.className="project-open";btn.type="button";btn.dataset.title=item.title;btn.dataset.subtitle=[item.game,category].filter(Boolean).join(" · ");btn.dataset.image=item.image_url||"";btn.setAttribute("aria-label","Preview "+item.title);
  const media=document.createElement("div");media.className="project-image";if(item.image_url){const img=document.createElement("img");img.src=item.image_url;img.alt=item.title;img.loading="lazy";media.append(img)}else{const hint=document.createElement("span");hint.className="image-hint";hint.textContent="ADD YOUR RENDER";media.append(hint)}
  const tag=document.createElement("span");tag.className="project-tag";tag.textContent=String(i+1).padStart(2,"0")+" / "+category.toUpperCase();media.append(tag);const corner=document.createElement("span");corner.className="corner-mark";corner.textContent="↗";media.append(corner);btn.append(media);bindPreview(btn);
  const info=document.createElement("div");info.className="project-info";const left=document.createElement("div");const h=document.createElement("h3");h.textContent=item.title;const desc=document.createElement("p");desc.textContent=(item.game||"PERSONAL").toUpperCase();left.append(h,desc);const badge=document.createElement("span");badge.className="category-pill";badge.textContent=category.toUpperCase();info.append(left,badge);card.append(btn,info);grid.append(card);
 });updateGallery();
}
loadPortfolio().catch(err=>console.warn("Portfolio database is not configured yet:",err));
 
function webUrl(v){v=String(v||"").trim();if(!v)return"";if(!/^https?:\/\//i.test(v))v="https://"+v;try{return new URL(v).href}catch{return""}}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
async function loadContributions(){if(!configured()||!window.supabase)return;const db=window.supabase.createClient(window.SUPABASE_CONFIG.url,window.SUPABASE_CONFIG.anonKey);
 const {data,error}=await db.from("contributions").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:false});
 if(error){console.warn("Contributions:",error.message);return}if(!data.length)return;
 const grid=document.getElementById("contribGrid");grid.innerHTML="";
 data.forEach(g=>{const card=el("article","contrib-card");const media=el("div","project-image");if(g.image_url){const img=el("img");img.src=g.image_url;img.alt=g.name;img.loading="lazy";media.append(img)}else media.append(el("span","image-hint",g.name));
  const body=el("div","contrib-body");body.append(el("h3","",g.name));const stats=el("div","contrib-stats");
  const [visits,members]=[["VISITS",g.visits],["DISCORD MEMBERS",g.discord_members]].map(([label,value])=>{const box=el("div"),num=el("strong","",value||"");box.append(num,el("span","",label));box.hidden=!value;stats.append(box);return num});
  liveStats(g,visits,members);
  const links=el("div","contrib-links");[["PLAY ON ROBLOX",g.roblox_url],["JOIN DISCORD",g.discord_url]].forEach(([label,url])=>{const href=webUrl(url);if(!href)return;const a=el("a","",label);a.href=href;a.target="_blank";a.rel="noopener noreferrer";links.append(a)});
  body.append(stats,links);card.append(media,body);grid.append(card)});
 document.getElementById("gameCount").textContent=String(data.length).padStart(2,"0");document.getElementById("contribEmpty").hidden=true}
function liveStats(g,visitsEl,membersEl){
 const roblox=webUrl(g.roblox_url),discord=webUrl(g.discord_url);
 const place=(roblox.match(/roblox\.com\/(?:[a-z-]+\/)?games\/(\d+)/i)||roblox.match(/[?&]placeId=(\d+)/i)||[])[1]||"";
 const invite=(discord.match(/(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]+)/i)||[])[1]||"";
 if(!place&&!invite)return;
 const short=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1});
 const show=(node,n)=>{if(typeof n!=="number")return;node.textContent=short.format(n);node.parentElement.hidden=false};
 const update=()=>fetch(`/api/stats?${new URLSearchParams({place,invite})}`).then(r=>r.ok?r.json():null).then(d=>{if(d){show(visitsEl,d.visits);show(membersEl,d.members)}}).catch(()=>{});
 update();setInterval(update,300000)}
loadContributions().catch(err=>console.warn("Contributions:",err));
 const cards=[...document.querySelectorAll(".project-card")],filters=[...document.querySelectorAll(".filter")],search=document.getElementById("search"),count=document.getElementById("count"),empty=document.getElementById("emptyState");let activeFilter="all";
function updateGallery(){const term=search.value.trim().toLowerCase();let visible=0;document.querySelectorAll(".project-card").forEach(card=>{const ok=(activeFilter==="all"||card.dataset.category===activeFilter)&&(!term||(card.dataset.search+" "+card.innerText).toLowerCase().includes(term));card.hidden=!ok;if(ok)visible++});count.textContent=String(visible).padStart(2,"0");empty.hidden=visible!==0}
filters.forEach(b=>b.addEventListener("click",()=>{filters.forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.filter;updateGallery()}));search.addEventListener("input",updateGallery);
const year=new Date().getFullYear();document.getElementById("year").textContent=year;document.getElementById("yearFooter").textContent=year;
const lightbox=document.getElementById("lightbox"),lbImage=document.getElementById("lightboxImage");
function bindPreview(btn){btn.addEventListener("click",()=>{lbImage.style.backgroundImage=btn.dataset.image?`url("${btn.dataset.image}")`:"none";document.getElementById("lightboxTitle").textContent=btn.dataset.title;document.getElementById("lightboxSubtitle").textContent=btn.dataset.subtitle;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false")})}
document.querySelectorAll(".project-open").forEach(bindPreview);
function closeLightbox(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true")}document.getElementById("lightboxClose").addEventListener("click",closeLightbox);lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLightbox()});
const copyBtn=document.getElementById("copyDiscord");copyBtn.addEventListener("click",async()=>{const username=document.querySelector(".discord-line strong").textContent;const feedback=document.getElementById("copyFeedback");try{await navigator.clipboard.writeText(username);feedback.textContent="COPIED"}catch{feedback.textContent=username}});
function configured(){return window.SUPABASE_CONFIG&&window.SUPABASE_CONFIG.url.startsWith("https://")&&window.SUPABASE_CONFIG.anonKey&&!window.SUPABASE_CONFIG.anonKey.includes("YOUR_")}
async function loadPortfolio(){if(!configured()||!window.supabase)return;const db=window.supabase.createClient(window.SUPABASE_CONFIG.url,window.SUPABASE_CONFIG.anonKey);
 const {data:settings}=await db.from("site_settings").select("*").eq("id",1).maybeSingle();
 if(settings){const pill=document.getElementById("commissionPill"),label=document.getElementById("commissionText");const open=settings.commission_status!=="closed";pill.classList.toggle("closed",!open);label.textContent=open?"COMMISSIONS OPEN":"COMMISSIONS CLOSED";if(settings.background_url){document.querySelector(".custom-background").style.backgroundImage=`url("${settings.background_url}")`}
  const about=document.querySelector(".about-text .lead");if(settings.bio)about.textContent=settings.bio;const aboutBody=document.querySelector(".about-text p:not(.lead)");if(settings.about_text)aboutBody.textContent=settings.about_text;
  const discord=document.querySelector(".discord-line strong");if(settings.discord_username)discord.textContent=settings.discord_username;
  const links=[settings.guns_url,settings.discord_url,settings.roblox_url];document.querySelectorAll(".contact-card").forEach((a,i)=>{if(links[i])a.href=links[i]});
  const tagline=document.querySelector(".tagline");if(settings.tagline)tagline.textContent=settings.tagline;
 }
 const {data:projects,error}=await db.from("projects").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:false});
 if(error||!projects||!projects.length)return;
 const grid=document.getElementById("projectGrid");grid.innerHTML="";
 projects.forEach((item,i)=>{const category=(item.category||"other").toLowerCase();const card=document.createElement("article");card.className="project-card";card.dataset.category=category;card.dataset.search=[item.title,item.game,item.description,category].join(" ").toLowerCase();
  const btn=document.createElement("button");btn.className="project-open";btn.type="button";btn.dataset.title=item.title;btn.dataset.subtitle=[item.game,category].filter(Boolean).join(" · ");btn.dataset.image=item.image_url||"";btn.setAttribute("aria-label","Preview "+item.title);
  const media=document.createElement("div");media.className="project-image";if(item.image_url){const img=document.createElement("img");img.src=item.image_url;img.alt=item.title;img.loading="lazy";media.append(img)}else{const hint=document.createElement("span");hint.className="image-hint";hint.textContent="ADD YOUR RENDER";media.append(hint)}
  const tag=document.createElement("span");tag.className="project-tag";tag.textContent=String(i+1).padStart(2,"0")+" / "+category.toUpperCase();media.append(tag);const corner=document.createElement("span");corner.className="corner-mark";corner.textContent="↗";media.append(corner);btn.append(media);bindPreview(btn);
  const info=document.createElement("div");info.className="project-info";const left=document.createElement("div");const h=document.createElement("h3");h.textContent=item.title;const desc=document.createElement("p");desc.textContent=(item.game||"PERSONAL").toUpperCase();left.append(h,desc);const badge=document.createElement("span");badge.className="category-pill";badge.textContent=category.toUpperCase();info.append(left,badge);card.append(btn,info);grid.append(card);
 });updateGallery();
}
loadPortfolio().catch(err=>console.warn("Portfolio database is not configured yet:",err));

function webUrl(v){v=String(v||"").trim();if(!v)return"";if(!/^https?:\/\//i.test(v))v="https://"+v;try{return new URL(v).href}catch{return""}}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
async function loadContributions(){if(!configured()||!window.supabase)return;const db=window.supabase.createClient(window.SUPABASE_CONFIG.url,window.SUPABASE_CONFIG.anonKey);
 const {data,error}=await db.from("contributions").select("*").order("sort_order",{ascending:true}).order("created_at",{ascending:false});
 if(error){console.warn("Contributions:",error.message);return}if(!data.length)return;
 const grid=document.getElementById("contribGrid");grid.innerHTML="";
 data.forEach(g=>{const card=el("article","contrib-card");const media=el("div","project-image");if(g.image_url){const img=el("img");img.src=g.image_url;img.alt=g.name;img.loading="lazy";media.append(img)}else media.append(el("span","image-hint",g.name));
  const body=el("div","contrib-body");body.append(el("h3","",g.name));const stats=el("div","contrib-stats");
  [["VISITS",g.visits],["DISCORD MEMBERS",g.discord_members]].forEach(([label,value])=>{if(!value)return;const box=el("div");box.append(el("strong","",value),el("span","",label));stats.append(box)});
  const links=el("div","contrib-links");[["PLAY ON ROBLOX",g.roblox_url],["JOIN DISCORD",g.discord_url]].forEach(([label,url])=>{const href=webUrl(url);if(!href)return;const a=el("a","",label);a.href=href;a.target="_blank";a.rel="noopener noreferrer";links.append(a)});
  body.append(stats,links);card.append(media,body);grid.append(card)});
 document.getElementById("gameCount").textContent=String(data.length).padStart(2,"0");document.getElementById("contribEmpty").hidden=true}
loadContributions().catch(err=>console.warn("Contributions:",err));
