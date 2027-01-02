// The résumé (/cv/): skill cloud, experience, side projects and education, with a by-skill filter
// that re-renders everything.
import {coveredMonths, durStr, fmtDur, range} from "./dates.js"
import {CATLBL, EDU, MODELBL, SIDE, WORK} from "./data.js"
import {clear, el} from "./dom.js"
import {CAT_ORDER, expand, SKILLS, tag} from "./skills.js"
import {clearBadge, tagEl, tagRow} from "./tags.js"

// Totals used as the denominator when filtering (professional experience, and side projects).
const TOTAL_MONTHS = coveredMonths(WORK)
const TOTAL_SIDE_MONTHS = coveredMonths(SIDE)
const TOTAL_EDU_MONTHS = coveredMonths(EDU)

// Fill a section's duration badge: "filtered / total", or just one value when they are equal (or nothing when empty).
function durBadge(id, items, totalMonths, lang) {
  const el = document.getElementById(id)
  if (!el) return
  if (!items.length) {
    el.textContent = ""
    return
  }
  const m = coveredMonths(items)
  el.textContent = m === totalMonths ? fmtDur(totalMonths, lang) : `${fmtDur(m, lang)} / ${fmtDur(totalMonths, lang)}`
}

// --- skill filtering -------------------------------------------------------
// Free text matches a skill by its name, or by its category label (so typing
// e.g. "devops" or "physique" filters a whole family of skills).
function matches(key, q, lang) {
  const s = SKILLS[key]
  if (!s) return false
  if (s[0].toLowerCase().includes(q)) return true
  const c = CATLBL[s[2]]
  return !!c && c[lang].toLowerCase().includes(q)
}

// The skill whose display name equals the query exactly (case-insensitive), if any.
// Such a query (typed or set by clicking a tag) switches the Skills section to focus mode.
function exactKey(q) {
  return q ? Object.keys(SKILLS).find(k => SKILLS[k][0].toLowerCase() === q) || null : null
}

// The category whose label (in either language) equals the query exactly, if any.
// Categories act as implicit "more general" skills: selecting one keeps every
// item practising any skill of that category. An exact skill match wins over it.
function exactCat(q) {
  return q ? Object.keys(CATLBL).find(c =>
    CATLBL[c].en.toLowerCase() === q || CATLBL[c].fr.toLowerCase() === q) || null : null
}

// Keep an item when an exact skill is selected (clicked tag, implied skills included),
// or an exact category is selected (any of its skills), or a free-text query matches.
function keep(sk, q, key, cat, lang) {
  if (key) return expand(sk).includes(key)
  if (cat) return expand(sk).some(k => SKILLS[k] && SKILLS[k][2] === cat)
  return !q || expand(sk).some(k => matches(k, q, lang))
}

// --- practice counts (implied skills included) -----------------------------
// Computed once; drives the font-size "cloud".
const COUNT = {}
const groupedKeys = {}
{
  const seen = new Set()
  const bump = k => {
    COUNT[k] = (COUNT[k] || 0) + 1
  }
  const push = k => {
    if (SKILLS[k] && !seen.has(k)) {
      seen.add(k)
      const c = SKILLS[k][2];
      (groupedKeys[c] = groupedKeys[c] || []).push(k)
    }
  }
  const feed = arr => arr.forEach(k => {
    bump(k)
    push(k)
  })
  WORK.forEach(g => g.projects.forEach(p => feed(expand(p.sk))))
  SIDE.forEach(s => feed(expand(s.sk)))
  EDU.forEach(e => feed(expand(e.sk)))
}
const MAX_COUNT = Math.max(1, ...Object.values(COUNT))

// Small remote / hybrid / on-site indicator shown in an experience header.
function modeBadge(mode, lang) {
  const m = mode && MODELBL[mode]
  if (!m) return null
  return el("span", {class: "mode mode-" + mode, title: m[lang]}, m.icon + " " + m[lang])
}

// --- section renderers -----------------------------------------------------
// Category label, rendered as a button so a click filters by that category (see cv.js).
// When it is the active filter, it carries the "×" badge like an active skill tag.
function catEl(c, lang, active = false) {
  const b = el("button", {
    class: "skill-cat" + (active ? " cat-active" : ""), type: "button", "data-cat": c,
    "data-name": CATLBL[c][lang],
    title: active
      ? (lang === "fr" ? "Retirer le filtre" : "Remove the filter")
      : (lang === "fr" ? "Filtrer par cette catégorie" : "Filter by this category")
  }, CATLBL[c][lang])
  if (active) b.append(clearBadge(lang))
  return b
}

function renderSkills(lang, q, key, cat) {
  const root = document.getElementById("skill-rows")
  clear(root)
  // Focus mode: a skill was clicked — show only it, with its detailed description as the external doc link.
  if (key && SKILLS[key]) {
    const t = tag(key, lang)
    const c = SKILLS[key][2]
    const desc = t.desc || t.name
    root.append(el("div", {class: "skill-row skill-focus"},
      CATLBL[c] ? catEl(c, lang) : el("div", {class: "skill-cat"}, ""),
      el("div", {class: "skill-focus-body"},
        tagEl(key, {cloud: true, lang, active: true, count: COUNT[key], maxCount: MAX_COUNT}),
        el("span", {class: "skill-sep"}, ":"),
        el("a", {href: t.url, target: "_blank", rel: "noopener", class: "skill-doc"}, desc)
      )
    ))
    return
  }
  // Category focus: only that category's row, with all of its skills.
  const cats = cat ? [cat] : CAT_ORDER
  cats.filter(c => groupedKeys[c]).forEach(c => {
    const keys = groupedKeys[c]
      .filter(k => cat || !q || matches(k, q, lang))
      .sort((a, b) => (COUNT[b] || 0) - (COUNT[a] || 0))
    if (!keys.length) return
    root.append(el("div", {class: "skill-row"},
      catEl(c, lang, c === cat),
      el("div", {class: "tags cloud"}, keys.map(k => tagEl(k, {cloud: true, lang, count: COUNT[k], maxCount: MAX_COUNT})))
    ))
  })
}

function renderWork(lang, txt, q, key, cat) {
  const root = document.getElementById("exp-list")
  clear(root)
  const groups = WORK
    .map(g => ({g, projects: g.projects.filter(p => keep(p.sk, q, key, cat, lang))}))
    .filter(x => x.projects.length)
  // Duration badge: "filtered / total", collapsing to a single value when they are equal.
  durBadge("total-dur", groups.map(x => x.g), TOTAL_MONTHS, lang)
  groups
    .forEach(({g, projects}) => {
      const head = el("div", {class: "card-head"},
        el("div", {},
          el("a", {href: g.url, target: "_blank", rel: "noopener", class: "org"}, g.org),
          el("span", {class: "role"}, lang === "fr" ? g.tFr : g.tEn)
        ),
        el("div", {class: "dates-wrap"},
          el("span", {class: "dates"}, range(g, lang, txt.present)),
          el("span", {class: "dur"}, durStr(g.s, g.e, lang)),
          modeBadge(g.mode, lang)
        )
      )
      const list = el("ul", {class: "proj-list"}, projects.map(p =>
        el("li", {class: "proj"},
          el("div", {class: "proj-title", html: lang === "fr" ? p.fr : p.en}),
          (lang === "fr" ? p.dFr : p.dEn) && el("p", {class: "proj-detail"}, lang === "fr" ? p.dFr : p.dEn),
          tagRow(p.sk, {lang})
        )
      ))
      const orgDesc = lang === "fr" ? g.descFr : g.descEn
      root.append(el("article", {class: "card exp-card"},
        head,
        orgDesc && el("p", {class: "org-desc"}, orgDesc),
        list
      ))
    })
}

function renderSide(lang, txt, q, key, cat, projects) {
  const root = document.getElementById("side-grid")
  clear(root)
  const items = projects.filter(s => keep(s.sk, q, key, cat, lang))
  durBadge("side-dur", items, TOTAL_SIDE_MONTHS, lang)
  items.forEach(s => {
    root.append(el("article", {class: "card side-card"},
      el("div", {class: "side-desc", html: lang === "fr" ? s.fr : s.en}),
      el("span", {class: "side-dates"}, range(s, lang, txt.present)),
      tagRow(s.sk, {lang})
    ))
  })
}

function renderEdu(lang, txt, q, key, cat) {
  const root = document.getElementById("edu-list")
  clear(root)
  const items = EDU.filter(e => keep(e.sk, q, key, cat, lang))
  durBadge("edu-dur", items, TOTAL_EDU_MONTHS, lang)
  items.forEach(e => {
    root.append(el("article", {class: "card edu-card"},
      el("div", {class: "card-head"},
        el("div", {},
          el("a", {href: e.url, target: "_blank", rel: "noopener", class: "org"}, e.org),
          el("span", {class: "role"}, lang === "fr" ? e.tFr : e.tEn)
        ),
        el("span", {class: "dates"}, range(e, lang, txt.present))
      ),
      tagRow(e.sk, {lang})
    ))
  })
}

// --- public API ------------------------------------------------------------
// Re-render every dynamic area for the given language and query.
// Any filter qualifies the Experience title ("Experience in <term>"): the recognised skill name when the
// filter matches one exactly, otherwise the raw query. The Skills title only turns singular on an exact match.
function renderTitles(lang, txt, key, cat, rawQuery) {
  const skillsH2 = document.querySelector("#skills h2")
  const workH2 = document.querySelector("#experience h2")
  if (skillsH2) skillsH2.textContent = key ? txt.skill : txt.skills
  if (workH2) {
    const term = key ? tag(key, lang).name : cat ? CATLBL[cat][lang] : rawQuery
    clear(workH2)
    if (term) {
      // The filtered term is a button carrying the "×" clear badge: hovering it shows
      // a tag-like highlight so it reads as removable, and clicking it clears the filter.
      workH2.append(txt.workIn + " ", el("button", {
        class: "filter-term filter-clear", type: "button",
        title: lang === "fr" ? "Retirer le filtre" : "Remove the filter"
      }, term, clearBadge(lang)))
    } else {
      workH2.append(txt.work)
    }
  }
}

export function renderAll(lang, txt, query, projects) {
  const raw = (query || "").trim()
  const q = raw.toLowerCase()
  const key = exactKey(q)
  const cat = key ? null : exactCat(q)
  renderTitles(lang, txt, key, cat, raw)
  renderSkills(lang, q, key, cat)
  renderWork(lang, txt, q, key, cat)
  renderSide(lang, txt, q, key, cat, projects)
  renderEdu(lang, txt, q, key, cat)
}
