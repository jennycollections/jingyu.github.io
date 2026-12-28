// THE PROGRAM: draws the pages, filters, notes and numbers. You normally do not need to edit this file.
let projects=[], notes=[];   // filled from projects/index.json and notes/index.json in start() at the bottom
let lang="en";
function term(value) { return lang === "de" ? (TERM_DE[value] || value) : value; }
function localized(record, key) { return lang === "de" ? (record[key + "De"] || record[key]) : record[key]; }
// TRANSLATIONS: each HTML element with data-i18n reads its label from text.js.
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-btn").forEach(button => {
    button.classList.toggle("active", button.id === "lang" + lang.toUpperCase());
  });
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.innerHTML = I18N[lang][element.dataset.i18n];
  });

  // Refresh open details without changing the current scroll position.
  renderAllFilters();
  renderProjects();
  renderNotes();
  const projectId = document.getElementById("projectDetail").dataset.id;
  const noteId = document.getElementById("noteDetail").dataset.id;
  if (projectId) renderProjectDetail(projectId);
  if (noteId) renderNoteDetail(noteId, true);
}

// ===== NOTES: newest first =====
function renderNotes() {
  const list = document.getElementById("notesList");
  const t = I18N[lang];
  if (!notes.length) {
    list.innerHTML = `<div class="note-empty"><strong>${t.notesEmpty}</strong>${t.notesEmptyHelp}</div>`;
    hideNoteDetail();
    return;
  }
  const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));
  list.innerHTML = sorted.map(note => `
    <button class="note-card" type="button" onclick="openNote('${note.id}')">
      <div class="note-date">${escapeHtml(formatNoteDate(note.date))} · ${escapeHtml(note.author || NOTE_AUTHOR)}</div>
      <h3>${escapeHtml(localized(note, "title"))}</h3>
      <p>${escapeHtml(localized(note, "excerpt"))}</p>
    </button>`).join("");
}

function formatNoteDate(value) {
  return new Intl.DateTimeFormat(lang === "de" ? "de-DE" : "en-GB", {
    day: "2-digit", month: "short", year: "numeric"
  }).format(new Date(value + "T12:00:00"));
}
// ===== Optional features: leave empty to switch off =====
let gcReady=false;const gcQueue=[];
if(GOATCOUNTER_CODE){window.goatcounter={no_onload:true,endpoint:`https://${GOATCOUNTER_CODE}.goatcounter.com/count`};const sc=document.createElement("script");sc.async=true;sc.src="https://gc.zgo.at/count.js";sc.onload=()=>{gcReady=true;gcQueue.splice(0).forEach(f=>f());};document.head.appendChild(sc);}
function trackView(path,title){if(!GOATCOUNTER_CODE)return;const go=()=>window.goatcounter.count({path,title});gcReady?go():gcQueue.push(go);}
function loadViews(id){const el=document.getElementById("noteViews");if(!el||!GOATCOUNTER_CODE)return;fetch(`https://${GOATCOUNTER_CODE}.goatcounter.com/counter/${encodeURIComponent("/notes/"+id)}.json`).then(r=>r.json()).then(d=>{el.textContent=`${d.count} ${lang==="de"?"Aufrufe":"views"}`;}).catch(()=>{});}
function loadComments(id){const box=document.getElementById("noteComments");if(!box)return;const g=GISCUS;if(!(g.repo&&g.repoId&&g.category&&g.categoryId)){box.innerHTML=`<div class="comments-placeholder">${lang==="de"?"Hier erscheinen Kommentare, sobald Giscus eingerichtet ist.":"Comments will appear here once Giscus is set up."}</div>`;return;}const c=document.createElement("script");c.src="https://giscus.app/client.js";c.async=true;c.crossOrigin="anonymous";Object.entries({repo:g.repo,"repo-id":g.repoId,category:g.category,"category-id":g.categoryId,mapping:"specific",term:"note-"+id,strict:"1","reactions-enabled":"1","emit-metadata":"0","input-position":"top",theme:"light",lang:lang}).forEach(([k,v])=>c.setAttribute("data-"+k,v));box.innerHTML="";box.appendChild(c);}
function renderNoteDetail(id,quiet=false){const n=notes.find(x=>x.id===id);if(!n)return;const t=I18N[lang],d=document.getElementById("noteDetail"),ttl=localized(n, "title"),ex=localized(n, "excerpt"),body=localized(n, "body");
  d.innerHTML=`<button class="detail-back" type="button" onclick="closeNote()">${t.noteBack}</button><h3 class="note-title">${escapeHtml(ttl)}</h3><div class="note-meta"><span>${escapeHtml(formatNoteDate(n.date))}</span><span>${escapeHtml(n.author||NOTE_AUTHOR)}</span><span id="noteViews"></span></div><p class="detail-summary">${escapeHtml(ex)}</p><div class="note-body">${marked.parse(body || "")}</div><div class="note-comments" id="noteComments"></div>`;
  document.getElementById("notesList").hidden = true;
  document.querySelector("#notes .section-head").hidden = true;
  d.classList.add("open");
  d.dataset.id = id;
  if(!quiet){trackView("/notes/"+id,ttl);}loadViews(id);loadComments(id);}
function hideNoteDetail() {
  const detail = document.getElementById("noteDetail");
  detail.classList.remove("open");
  detail.innerHTML = "";
  delete detail.dataset.id;
  document.getElementById("notesList").hidden = false;
  document.querySelector("#notes .section-head").hidden = false;
}
function openNote(id) { navigate("#note/" + encodeURIComponent(id)); }
function closeNote() { navigate("#notes"); }

// ===== PROJECT FILTERS =====
const selectedFilters = {industry:new Set(),method:new Set(),software:new Set()};
function groupValues(group){return group.items.length?[group.name,...group.items]:[group.name];}
function renderFilter(key){
  const config=filterConfig[key],root=config.element;
  const selected=[...selectedFilters[key]];
  const label=selected.length?`${selected.length} selected`:config.allLabel[lang];
  root.innerHTML=`<button class="filter-trigger" type="button" aria-expanded="${root.classList.contains('open')}" onclick="toggleFilterMenu('${key}')"><span class="filter-selection">${escapeHtml(label)}</span><span aria-hidden="true">⌄</span></button><div class="filter-menu">${config.groups.map((g,i)=>{
    const vals=groupValues(g),checked=vals.every(v=>selectedFilters[key].has(v)),partial=!checked && vals.some(v=>selectedFilters[key].has(v)),expanded=root.querySelector(`[data-group="${key}-${i}"]`)?.classList.contains('expanded')||false;
    return `<div class="filter-group ${expanded?'expanded':''}" data-group="${key}-${i}"><div class="filter-parent"><input type="checkbox" id="${key}-parent-${i}" ${checked?'checked':''} ${partial?'data-partial="true"':''} onchange="toggleFilterGroup('${key}',${i},this.checked)"><label for="${key}-parent-${i}">${escapeHtml(term(g.name))}</label>${g.items.length?`<button class="filter-expand" type="button" aria-label="Expand ${escapeHtml(g.name)}" onclick="toggleFilterGroupView('${key}',${i})">${expanded?'▾':'▸'}</button>`:''}</div>${g.items.length?`<div class="filter-children">${g.items.map((v,j)=>`<div class="filter-child"><input type="checkbox" id="${key}-child-${i}-${j}" ${selectedFilters[key].has(v)?'checked':''} onchange="toggleFilterValue('${key}',${JSON.stringify(v).replace(/"/g,'&quot;')},this.checked)"><label for="${key}-child-${i}-${j}">${escapeHtml(term(v))}</label></div>`).join('')}</div>`:''}</div>`;
  }).join('')}</div>`;
  root.querySelectorAll('input[data-partial="true"]').forEach(el=>{el.indeterminate=true;});
}
function toggleFilterMenu(key){const root=filterConfig[key].element;root.classList.toggle('open');const b=root.querySelector('.filter-trigger');b.setAttribute('aria-expanded',String(root.classList.contains('open')));}
document.addEventListener('click',event=>{if(!event.target.closest('.hier-filter')){Object.values(filterConfig).forEach(config=>{if(config.element.classList.contains('open')){config.element.classList.remove('open');const trigger=config.element.querySelector('.filter-trigger');if(trigger)trigger.setAttribute('aria-expanded','false');}});}});
function toggleFilterGroupView(key,index){const root=filterConfig[key].element,group=root.querySelector(`[data-group="${key}-${index}"]`);group.classList.toggle('expanded');const btn=group.querySelector('.filter-expand');btn.textContent=group.classList.contains('expanded')?'▾':'▸';}
function toggleFilterGroup(key,index,checked){const group=filterConfig[key].groups[index];groupValues(group).forEach(v=>checked?selectedFilters[key].add(v):selectedFilters[key].delete(v));renderAllFilters();renderProjects();}
function toggleFilterValue(key,value,checked){checked?selectedFilters[key].add(value):selectedFilters[key].delete(value);renderAllFilters();renderProjects();}
function sortFilters(){const loc=lang==='de'?'de':'en',cmp=(x,y)=>term(x).localeCompare(term(y),loc,{sensitivity:'base'});Object.values(filterConfig).forEach(c=>{c.groups.forEach(g=>g.items.sort(cmp));c.groups.sort((a,b)=>cmp(a.name,b.name));});}
// ===== ABOUT ME =====
// About-page numbers: experience is counted from the start of TUM studies and study projects.
function renderStats(){
  const years = ((Date.now() - START_DATE) / (365.25 * 864e5)).toFixed(1);
  const methods = new Set(projects.flatMap(p => p.methods || [])).size;
  document.getElementById("statYearsValue").textContent = years;
  document.getElementById("statProjectsValue").textContent = projects.length;
  document.getElementById("statMethodsValue").textContent = methods;
}
function renderAbout() {
  const link = document.getElementById("priceHighlight");
  const project = projects.find(p => p.id === "second-hand-car-price-prediction");
  link.querySelector(".bento-arrow").hidden = !project;
  if (project) link.href = "#project/" + project.id;
  else link.removeAttribute("href");
}
function renderAllFilters(){sortFilters();Object.keys(filterConfig).forEach(renderFilter);}
// ===== PROJECT LIBRARY =====
function selectedProjects(){
  return projects.filter(p=>{
    const matches=(key,field)=>selectedFilters[key].size===0||[...selectedFilters[key]].some(v=>{const have=p[field]||[],det=filterConfig[key].details||{};return have.includes(v)||(det[v]||[]).some(d=>have.includes(d));});
    return matches('industry','industries')&&matches('method','methods')&&matches('software','software');
  }).sort((a,b)=>a.name.localeCompare(b.name,undefined,{sensitivity:'base'}));
}
function renderProjects(){
  const list=selectedProjects(),grid=document.getElementById('projectGrid'),t=I18N[lang];
  const activeCount=Object.values(selectedFilters).reduce((n,set)=>n+set.size,0);
  document.getElementById('resultCount').textContent=`${list.length} ${list.length===1?t.one:t.many} · ${activeCount?t.filtered:t.sorted}`;
  const chips=[];
  for(const [key,set] of Object.entries(selectedFilters)) for(const v of set) chips.push(`${key==='industry'?(lang==='de'?'Branche':'Industry'):key==='method'?(lang==='de'?'Ansatz':'Approach'):(lang==='de'?'Tool':'Tool')}: ${term(v)}`);
  document.getElementById('activeFilters').innerHTML=chips.map(c=>`<span class="chip">${escapeHtml(c)}</span>`).join('');
  if(!list.length){grid.innerHTML=`<div class="empty"><strong>${t.none}</strong>${t.noneHelp}</div>`;return;}
  grid.innerHTML=list.map(p=>`<button class="project-card" type="button" onclick="openProject('${p.id}')"><div class="card-top"><span class="category">${escapeHtml(term(p.industries[0]||'Project'))}</span><span class="arrow">↗</span></div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(localized(p, "summary"))}</p><div class="card-tags">${[...p.methods.slice(0,3),...p.software.slice(0,2)].map(v=>`<span class="tag">${escapeHtml(term(v))}</span>`).join('')}</div></button>`).join('');
}
function clearFilters(){Object.values(selectedFilters).forEach(set=>set.clear());renderAllFilters();renderProjects();}
function escapeHtml(value){return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function resourceLink(url,label){
  return url ? `<a class="resource-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>` : `<span class="resource-link disabled" aria-disabled="true">${label} — ${I18N[lang].later}</span>`;
}
// All linked resource rows use the same structure.
function resourceRow(url, name, filename, icon, repo = false) {
  return `<a class="resource-link${repo ? " repo-link" : ""}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
    <span class="resource-icon" aria-hidden="true">${icon}</span>
    <span class="resource-info">
      <span class="resource-name">${escapeHtml(name)}</span>
      <span class="resource-filename">${escapeHtml(filename || "")}</span>
    </span>
    <span class="resource-arrow" aria-hidden="true">↗</span>
  </a>`;
}
function renderProjectResources(project, t) {
  if (!Array.isArray(project.resources)) {
    return resourceLink(project.reportUrl, t.report) + resourceLink(project.codeUrl, t.code);
  }
  const icons = { dataset: "▤", code: "⌘", report: "▧" };
  const rows = project.resources.filter(r => r.url)
    .map(r => resourceRow(r.url, r.name, r.file, icons[r.type] || "↗"));
  if (project.githubUrl) {
    rows.push(resourceRow(project.githubUrl, "GitHub Repository", "View the complete project repository", "⌘", true));
  }
  return rows.join("");
}
function renderProjectDetail(id){
  const p = projects.find(item => item.id === id); if(!p) return;
  const detail = document.getElementById("projectDetail");
  const t=I18N[lang], objective=localized(p, "objective"), findings=localized(p, "findings");
  detail.innerHTML = `
    <button class="detail-back" type="button" onclick="closeProject()">${t.back}</button>
    <div class="kicker">${escapeHtml(p.industries.map(term).join(" · "))}</div>
    <h3>${escapeHtml(p.name)}</h3>
    <div class="detail-meta">${[...p.methods,...p.software].map(x=>`<span class="chip">${escapeHtml(term(x))}</span>`).join("")}</div>
    <div class="detail-columns"><div>
      <h4>${t.objective}</h4><p>${escapeHtml(objective)}</p>
      <h4>${t.approach}</h4><ul>${(localized(p, "approach")).map(x=>`<li>${escapeHtml(x)}</li>`).join("")}</ul>
      <h4>${t.findings}</h4><p>${escapeHtml(findings)}</p>
    </div><div><h4>${t.resources}</h4><p>${t.resourceIntro}</p>
      <div class="resource-links">${renderProjectResources(p,t)}</div>
      <div class="detail-note">${escapeHtml(p.status)}</div>
    </div></div>`;
  detail.classList.add("open");
  document.getElementById("projectGrid").hidden = true;
  document.querySelector(".project-toolbar").hidden = true;
  detail.dataset.id = p.id;
}
function hideProjectDetail() {
  const detail = document.getElementById("projectDetail");
  detail.classList.remove("open");
  detail.innerHTML = "";
  delete detail.dataset.id;
  document.getElementById("projectGrid").hidden = false;
  document.querySelector(".project-toolbar").hidden = false;
}
function openProject(id) { navigate("#project/" + encodeURIComponent(id)); }
function closeProject() { navigate("#projects"); }

function toggleNav(){const n=document.getElementById("navlinks"),b=document.querySelector(".menu");const o=n.classList.toggle("open");b.setAttribute("aria-expanded",String(o));}
function closeNav(){document.getElementById("navlinks").classList.remove("open");document.querySelector(".menu").setAttribute("aria-expanded","false");}

// ===== NAVIGATION =====
// All five sections stay in normal document flow. Menu links and project/note links
// use the same hash router; ordinary browser scrolling needs no wheel interception.
const pages = [...document.querySelectorAll("main .page")];
const navLinks = [...document.querySelectorAll("#navlinks a")];
let scrollTimer;

function currentSection() {
  const headerBottom = document.querySelector(".top").getBoundingClientRect().bottom;
  const marker = headerBottom + Math.min(140, window.innerHeight * 0.2);
  return pages.filter(page => page.getBoundingClientRect().top <= marker).at(-1) || pages[0];
}

function sectionHash(page) {
  const projectId = document.getElementById("projectDetail").dataset.id;
  const noteId = document.getElementById("noteDetail").dataset.id;
  if (page.id === "projects" && projectId) return "#project/" + encodeURIComponent(projectId);
  if (page.id === "notes" && noteId) return "#note/" + encodeURIComponent(noteId);
  return "#" + page.id;
}

function updateNavigation() {
  const page = currentSection();
  navLinks.forEach(link => {
    const active = link.hash === "#" + page.id;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  // Replace (rather than append) the URL when the visitor finishes scrolling.
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const hash = sectionHash(currentSection());
    if (location.hash !== hash) history.replaceState(null, "", hash);
  }, 200);
}

function scrollToSection(id, smooth) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id).scrollIntoView({
    behavior: smooth && !reduceMotion ? "smooth" : "auto",
    block: "start"
  });
}

function route(hash, smooth = true) {
  clearTimeout(scrollTimer);
  const [kind, ...parts] = hash.slice(1).split("/");
  let id;
  try { id = decodeURIComponent(parts.join("/")); }
  catch { id = ""; }

  let section = kind;
  if (kind === "project" && projects.some(p => p.id === id)) {
    section = "projects";
    renderProjectDetail(id);
  } else if (kind === "note" && notes.some(n => n.id === id)) {
    section = "notes";
    renderNoteDetail(id);
  } else {
    if (kind === "project") section = "projects";
    if (kind === "note") section = "notes";
    if (!pages.some(page => page.id === section)) section = "home";
    if (section === "projects") hideProjectDetail();
    if (section === "notes") hideNoteDetail();
    history.replaceState(null, "", "#" + section);
  }

  closeNav();
  scrollToSection(section, smooth);
  updateNavigation();
}

function navigate(hash) {
  if (location.hash !== hash) history.pushState(null, "", hash);
  route(hash);
}

document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && !event.defaultPrevented && event.button === 0 &&
      !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    navigate(link.hash);
  }
  if (!event.target.closest(".top")) closeNav();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNav();
});

// ===== START-UP =====
async function loadJSON(path) {
  try {
    const response = await fetch(path, { cache: "no-cache" });
    if (!response.ok) throw new Error(response.status);
    return await response.json();
  } catch (error) {
    console.warn("Could not load " + path, error);
    return [];
  }
}

async function start() {
  document.getElementById("year").textContent = new Date().getFullYear();
  [projects, notes] = await Promise.all([
    loadJSON("projects/index.json"),
    loadJSON("notes/index.json")
  ]);
  setLanguage("en");
  renderStats();
  renderAbout();
  route(location.hash || "#home", false);
  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  window.addEventListener("hashchange", () => route(location.hash, false));
}
start();
