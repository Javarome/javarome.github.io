// What every page shares: site (professional or personal) and language detection, header, footer,
// static translations and the animated background. Importing this module sets the page up.
import {initBackground} from "./background.js"
import {LINKS, TXT, TXT_PERSONAL} from "./data.js"
import {el} from "./dom.js"
import {detectSite, SITES} from "./site.js"

export const siteName = detectSite(location)
export const site = SITES[siteName]

// Auto-detected from the browser; ?lang=fr|en overrides.
function detectLang() {
  const forced = new URLSearchParams(location.search).get("lang")
  if (forced === "fr" || forced === "en") return forced
  return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en"
}

export const lang = detectLang()

const PATHS = {cv: "/cv/", projects: "/projects/", articles: "/articles/"}
const pageName = Object.keys(PATHS).find(name => location.pathname.startsWith(PATHS[name]))

// The résumé introduces the professional on both sites.
const personal = siteName === "personal" ? TXT_PERSONAL[lang] : {}
export const txt = {...TXT[lang], ...personal, ...(pageName === "cv" && {title: TXT[lang].title, statement: TXT[lang].statement})}

// --- URLs ------------------------------------------------------------------
// Link to another page of the site, keeping a forced language or site.
export function pageUrl(path, params = {}) {
  const current = new URLSearchParams(location.search)
  const target = new URLSearchParams(params)
  for (const name of ["lang", "site"]) if (current.has(name)) target.set(name, current.get(name))
  return path + (target.size ? "?" + target : "")
}

// Make the chips of an element open the page of a list, filtered. Ctrl/Cmd/Shift-click still opens
// the documentation of a skill.
export function chipsOpen(node, path) {
  node.addEventListener("click", e => {
    const target = e.target.closest("[data-skill]")
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    location.href = pageUrl(path, {tags: target.dataset.skill})
  })
}

// Reflect the state of the page in its URL, so that it can be reloaded or shared. Empty values are removed.
export function setParams(values) {
  const params = new URLSearchParams(location.search)
  for (const [name, value] of Object.entries(values)) {
    if (value) params.set(name, value)
    else params.delete(name)
  }
  history.replaceState(null, "", location.pathname + (params.size ? "?" + params : "") + location.hash)
}

// --- page ------------------------------------------------------------------

const main = document.querySelector("main")
// An article keeps its own title, description and language.
if (!main.querySelector(".post")) {
  document.documentElement.lang = lang
  document.querySelector("meta[name=description]").content = `Jérôme Beau, ${txt.title}`
  if (pageName) document.title = `Jérôme Beau — ${txt[pageName]}`
}

const canvas = el("canvas", {id: "bg-shader", "aria-hidden": "true"})
document.body.prepend(canvas,
  el("header", {class: "site-header"}, el("div", {class: "header-inner"},
    el("a", {class: "brand", href: pageUrl("/")}, "Javarome"),
    el("nav", {class: "nav"}, site.nav.map(name =>
      el("a", {href: pageUrl(PATHS[name]), "aria-current": name === pageName ? "page" : null}, txt[name])))
  )))
main.append(el("footer", {class: "footer"}, el("p", {},
  `Jérôme Beau — ${txt.title} · `,
  el("a", {href: `https://${SITES[siteName === "personal" ? "pro" : "personal"].host}`, id: "other-site"}, txt.otherSite))))

for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = txt[node.dataset.i18n]
for (const node of document.querySelectorAll("[data-i18n-ph]")) {
  node.placeholder = txt[node.dataset.i18nPh]
  node.setAttribute("aria-label", node.placeholder)
}

// Contact links. In print, their address is shown instead of their name.
document.getElementById("links")?.append(...site.links.map(name => {
  const {url} = LINKS.find(link => link.name === name)
  return el("a", {
    class: "link-pill", href: url, target: "_blank", rel: "noopener",
    "data-address": url.replace(/^(https:\/\/(www\.)?|mailto:)/, "")
  }, name)
}))

initBackground(canvas)
