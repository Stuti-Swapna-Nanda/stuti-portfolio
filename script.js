const cfg = window.PORTFOLIO || {};
const grid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function projectCard(p, i){
  const image = p.images?.[0];
  return `<article class="project-card reveal" data-project="${esc(p.id)}" tabindex="0" role="button" aria-label="View ${esc(p.title)} case study">
    <div class="project-visual">${image ? `<img src="${esc(image)}" alt="${esc(p.title)} dashboard preview" loading="lazy">` : `<div class="project-placeholder">${i===3?"195K+":"DATA"}<small style="display:block;font:8px var(--mono);letter-spacing:2px;margin-top:10px">PROJECT PREVIEW</small></div>`}</div>
    <div class="project-body"><div class="project-meta">${esc(p.category)}</div><h3>${esc(p.title)}</h3><div class="project-subtitle">${esc(p.subtitle)}</div><p>${esc(p.description)}</p>
    <div class="project-foot"><div class="chip-row">${(p.tools||[]).slice(0,4).map(t=>`<span>${esc(t)}</span>`).join("")}</div><span class="project-open">↗</span></div></div></article>`;
}
grid.innerHTML = (cfg.projects||[]).map(projectCard).join("");
function openProject(id){
 const p=(cfg.projects||[]).find(x=>x.id===id); if(!p)return;
 const imgs=(p.images||[]).map(src=>`<img src="${esc(src)}" alt="${esc(p.title)} project screenshot">`).join("");
 modalContent.innerHTML=`<div class="project-meta">${esc(p.category)}</div><h2>${esc(p.title)}</h2><div class="project-subtitle">${esc(p.subtitle)}</div><p>${esc(p.description)}</p>
 ${imgs?`<div class="modal-images">${imgs}</div>`:""}
 <h4>Challenge</h4><p>${esc(p.challenge)}</p><h4>Approach</h4><p>${esc(p.approach)}</p><h4>Outcome</h4><p>${esc(p.outcome)}</p>
 <div class="chip-row">${(p.tools||[]).map(t=>`<span>${esc(t)}</span>`).join("")}</div>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
grid.addEventListener("click",e=>{const card=e.target.closest("[data-project]");if(card)openProject(card.dataset.project)});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-project]")){e.preventDefault();openProject(e.target.dataset.project)}});
modal.addEventListener("click",e=>{if(e.target.hasAttribute("data-close"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
const nav=document.getElementById("mainNav");
document.getElementById("menuToggle").addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const themeBtn=document.getElementById("themeToggle");
const saved=localStorage.getItem("stuti-theme");if(saved==="dark")document.documentElement.dataset.theme="dark";
themeBtn.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"light";if(!dark)delete document.documentElement.dataset.theme;localStorage.setItem("stuti-theme",dark?"dark":"light")});
document.getElementById("year").textContent=new Date().getFullYear();
const email=cfg.email||"ADD_YOUR_EMAIL", linkedin=cfg.linkedin||"ADD_YOUR_LINKEDIN_URL", github=cfg.github||"ADD_YOUR_GITHUB_URL";
if(email!=="ADD_YOUR_EMAIL"){document.getElementById("emailText").textContent=email;document.getElementById("emailLink").href="mailto:"+email}
if(linkedin!=="ADD_YOUR_LINKEDIN_URL")document.getElementById("linkedinLink").href=linkedin;
else document.getElementById("linkedinLink").addEventListener("click",e=>e.preventDefault());
if(github!=="ADD_YOUR_GITHUB_URL")document.getElementById("githubLink").href=github;
else document.getElementById("githubLink").addEventListener("click",e=>e.preventDefault());
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.currentTarget);
 if(email==="ADD_YOUR_EMAIL"){document.getElementById("formNote").textContent="Add your email in content.js first, then this form will open your email app.";return}
 const subject=encodeURIComponent("Portfolio enquiry from "+data.get("name"));
 const body=encodeURIComponent("Name: "+data.get("name")+"\nEmail: "+data.get("email")+"\n\n"+data.get("message"));
 window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".section-heading,.project-card,.timeline-item,.skill-card,.education-list article,.about-lead,.note-card").forEach(el=>{el.classList.add("reveal");observer.observe(el)});
