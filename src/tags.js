// Skill tags, as shown on experiences, projects, articles and in the skill cloud.
import {el} from "./dom.js"
import {succession, tag} from "./skills.js"

// Small "×" badge shown on the tag/category currently used as the filter,
// to make it obvious that clicking it again removes the filter. The cross is
// drawn in CSS (see .tag-x) so it stays perfectly centred in its circle.
// As a <button> (used in the Experience title) it clears the filter on its own.
export function clearBadge(lang, tagName = "span") {
  const label = lang === "fr" ? "Retirer le filtre" : "Remove the filter"
  const attrs = tagName === "button"
    ? {class: "tag-x filter-clear", type: "button", "aria-label": label, title: label}
    : {class: "tag-x", "aria-hidden": "true", title: label}
  return el(tagName, attrs)
}

export function tagEl(key, {cloud = false, lang = "en", active = false, count = 1, maxCount = 1} = {}) {
  const t = tag(key, lang)
  // href is kept so Ctrl/Cmd/middle-click still opens the documentation; a plain click filters instead.
  // Category drives the background via a CSS class (so it can be themed for dark mode), not an inline colour.
  const a = el("a", {
    href: t.url,
    target: "_blank",
    rel: "noopener",
    "data-skill": key,
    "data-name": t.name,
    class: (cloud ? "tag tag-cloud" : "tag") + " cat-" + t.cat + (active ? " tag-active" : "")
  }, t.name)
  if (cloud) {
    const c = count
    a.style.fontSize = (0.78 + (c / maxCount) * 0.85).toFixed(2) + "rem"
    const label = lang === "fr" ? (c > 1 ? c + " projets" : "1 projet") : (c > 1 ? c + " projects" : "1 project")
    a.title = t.title + " · " + label
  } else {
    a.title = t.title
  }
  if (active) {
    a.title += lang === "fr" ? " · cliquer pour retirer le filtre" : " · click to remove the filter"
    a.append(clearBadge(lang))
  }
  return a
}

const isActive = (key, opts) => !!opts.activeKeys?.includes(key)

// A succession ("jest>vitest") renders as one group: the superseded tags struck through,
// then the current one. They stay clickable, so filtering by a retired tool still finds the
// items that once used it.
function successionEl(entry, lang, opts) {
  const keys = succession(entry)
  const current = tag(keys[keys.length - 1], lang).name
  const by = lang === "fr" ? "remplacé par " + current : "replaced by " + current
  return el("span", {class: "tag-succ"}, keys.map((k, i) => {
    const a = tagEl(k, {...opts, active: isActive(k, opts)})
    if (i < keys.length - 1) {
      a.classList.add("tag-past")
      a.title += " · " + by
    }
    return a
  }))
}

// opts.activeKeys marks the tags used as filters with the "×" badge.
export function tagRow(keys, opts = {}) {
  return el("div", {class: "tags"}, keys.map(k => k.includes(">")
    ? successionEl(k, opts.lang, opts)
    : tagEl(k, {...opts, active: isActive(k, opts)})))
}
