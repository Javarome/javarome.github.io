import {LINKS, SIDE, TXT, TXT_PERSONAL} from "./data.js"
import {detectSite, orderSections, SITES, sortProjects} from "./site.js"
import {renderAll} from "./render.js"
import {initBackground} from "./background.js"

// --- site (professional or personal) ---------------------------------------
const siteName = detectSite(location)
const site = SITES[siteName]
orderSections(site.sections)
const projects = sortProjects(SIDE, site.projects)

// --- language --------------------------------------------------------------
// Auto-detect from the browser, like the original site. ?lang=fr|en overrides.
function detectLang() {
  const forced = new URLSearchParams(location.search).get("lang")
  if (forced === "fr" || forced === "en") return forced
  const l = (navigator.language || "en").toLowerCase()
  return l.startsWith("fr") ? "fr" : "en"
}

const lang = detectLang()
const txt = siteName === "personal" ? {...TXT[lang], ...TXT_PERSONAL[lang]} : TXT[lang]
document.documentElement.lang = lang
document.querySelector("meta[name=description]").content = `Jérôme Beau, ${txt.title}`

// Footer link to the other version of the site.
const otherSite = document.getElementById("other-site")
otherSite.href = `https://${SITES[siteName === "personal" ? "pro" : "personal"].host}`

// --- static i18n -----------------------------------------------------------
for (const node of document.querySelectorAll("[data-i18n]")) {
  const v = txt[node.dataset.i18n]
  if (v != null) node.textContent = v
}
for (const node of document.querySelectorAll("[data-i18n-ph]")) {
  const v = txt[node.dataset.i18nPh]
  if (v != null) node.setAttribute("placeholder", v)
}
// #total-dur is filled by renderAll (renderWork), so it always reflects the displayed experiences.

// --- external links --------------------------------------------------------
const linksRoot = document.getElementById("links")
for (const name of site.links) {
  const l = LINKS.find(link => link.name === name)
  const a = document.createElement("a")
  a.className = "link-pill"
  a.href = l.url
  a.target = "_blank"
  a.rel = "noopener"
  a.textContent = l.name
  linksRoot.append(a)
}

// --- URL state -------------------------------------------------------------
// The page state is reflected in the URL so reloads restore it: the active filter as ?skill=…,
// and the section scrolled into view as #section-id. Uses replaceState so it doesn't spam history.
function updateUrl({skill, section} = {}) {
  const params = new URLSearchParams(location.search)
  if (skill !== undefined) {
    if (skill) params.set("skill", skill)
    else params.delete("skill")
  }
  const qs = params.toString()
  const hash = section !== undefined ? (section ? "#" + section : "") : location.hash
  history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + hash)
}

// --- dynamic content + skill filter ----------------------------------------
// The filter field is the single source of truth: an exact skill name (typed, or filled by
// clicking a tag) shows that skill's detail; any other text does a free-text search.
const search = document.getElementById("search")

// Re-render for the given filter. `anchor` is a node that survives re-rendering
// (e.g. the section the user clicked in): it is kept at the same viewport
// position, so toggling a filter doesn't make the page jump when content
// above the anchor grows or shrinks.
function applyFilter(value, anchor) {
  search.value = value
  updateUrl({skill: value})
  const keep = anchor && document.contains(anchor) ? anchor : null
  const before = keep ? keep.getBoundingClientRect().top : 0
  renderAll(lang, txt, value, projects)
  if (keep) {
    const delta = keep.getBoundingClientRect().top - before
    // "instant" bypasses the page's smooth scroll-behavior: this is a correction, not a move.
    if (delta) document.scrollingElement.scrollBy({top: delta, behavior: "instant"})
  }
}

// Restore the filter from ?skill= on load.
applyFilter(new URLSearchParams(location.search).get("skill") || "")

search.addEventListener("input", () => applyFilter(search.value))

// Clicking a skill tag fills the filter with that skill instead of opening its documentation.
// Clicking a category label fills it with the category name (filtering all its skills).
// Clicking the already-selected skill/category again clears the filter.
// Ctrl/Cmd/Shift-click (or middle-click) still opens the external doc link.
const toggleFilter = (name, anchor) =>
  applyFilter(search.value.trim().toLowerCase() === name.toLowerCase() ? "" : name, anchor)

document.addEventListener("click", e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return
  // The section the click happened in survives re-rendering: keep it in place on screen.
  const anchor = e.target.closest("section")
  // The "×" badge in the Experience title clears the filter directly.
  if (e.target.closest(".filter-clear")) {
    applyFilter("", anchor)
    return
  }
  const a = e.target.closest(".tag")
  if (a && a.dataset.skill) {
    e.preventDefault()
    // data-name excludes decorations like the "×" clear badge (textContent would include them).
    toggleFilter(a.dataset.name || a.textContent, anchor)
    return
  }
  const c = e.target.closest("[data-cat]")
  if (c) toggleFilter(c.dataset.name || c.textContent, anchor)
})

// --- scrollspy: reflect the section in view in the URL hash ----------------
const spySections = site.sections
  .map(id => document.getElementById(id))
  .filter(Boolean)
let currentSection = location.hash.slice(1) || null
const spy = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting && e.target.id !== currentSection) {
      currentSection = e.target.id
      updateUrl({section: currentSection})
    }
  }
}, {rootMargin: "-45% 0px -50% 0px", threshold: 0})
spySections.forEach(s => spy.observe(s))

// --- "early computer history" overlay --------------------------------------
const overlay = document.getElementById("early")
const openEarly = () => {
  overlay.hidden = false
}
const closeEarly = () => {
  overlay.hidden = true
}

document.getElementById("early-link").addEventListener("click", openEarly)
overlay.addEventListener("click", closeEarly)
// Clicks on links inside the panel shouldn't close it.
overlay.querySelector(".early-inner").addEventListener("click", e => {
  if (e.target.closest("a")) e.stopPropagation()
})
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !overlay.hidden) closeEarly()
})

// --- animated background ---------------------------------------------------
initBackground(document.getElementById("bg-shader"))
