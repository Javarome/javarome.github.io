// Search of a list by text and chips, combined: an item is kept when it contains every typed word
// and carries every selected chip. The state is kept in the URL (?q=…&tags=a,b).
import {clear, el} from "./dom.js"
import {lang, setParams, txt} from "./shell.js"
import {clearBadge} from "./tags.js"

const VISIBLE_CHIPS = 14

const normalize = text => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

// items: [{item, text, chips, keys}], with the chips to offer and all the keys (implied ones included) they match.
// chip: key => {name, cat}. render: (items, selected keys) => void. list: element whose chips act as filters.
export function initFilter({root, list, items, placeholder, chip, render}) {
  const params = new URLSearchParams(location.search)
  const entries = items.map(it => ({...it, text: normalize(it.text + " " + it.keys.map(k => chip(k).name).join(" "))}))
  const offered = [...new Set(entries.flatMap(it => it.chips))]
  let selected = (params.get("tags") || "").split(",").filter(k => offered.includes(k))
  let allChips = false

  const input = el("input", {id: "search", type: "search", placeholder, "aria-label": placeholder})
  input.value = params.get("q") || ""
  const chips = el("div", {class: "tags filter-chips", role: "group", "aria-label": txt.chips})
  const status = el("span", {role: "status"})
  const reset = el("button", {class: "text-button", type: "button"}, txt.clear)
  root.append(el("div", {class: "card filter"}, input, chips, el("p", {class: "filter-status"}, status, reset)))

  function update() {
    const words = normalize(input.value).split(/\s+/).filter(Boolean)
    const found = entries.filter(it => words.every(w => it.text.includes(w)) && selected.every(k => it.keys.includes(k)))

    // Only offer chips that still lead to results, the most frequent first.
    const counts = new Map(offered.map(k => [k, found.filter(it => it.keys.includes(k)).length]))
    const others = offered.filter(k => counts.get(k) && !selected.includes(k)).sort((a, b) => counts.get(b) - counts.get(a))
    const shown = allChips ? others : others.slice(0, VISIBLE_CHIPS)
    clear(chips)
    for (const key of [...selected, ...shown]) {
      const {name, cat} = chip(key)
      const active = selected.includes(key)
      chips.append(el("button", {
        class: `tag cat-${cat}` + (active ? " tag-active" : ""), type: "button", "data-skill": key, "aria-pressed": active
      }, name, active ? clearBadge(lang) : el("span", {class: "tag-count"}, counts.get(key))))
    }
    if (others.length > VISIBLE_CHIPS) {
      chips.append(el("button", {class: "text-button", type: "button", "data-more": ""},
        allChips ? txt.fewerChips : `+ ${others.length - VISIBLE_CHIPS}`))
    }

    const filtered = words.length || selected.length
    status.textContent = found.length ? `${found.length} / ${entries.length}` : txt.noResult
    reset.hidden = !filtered
    setParams({q: input.value.trim(), tags: selected.join(",")})
    render(found.map(it => it.item), selected)
  }

  function toggle(key) {
    selected = selected.includes(key) ? selected.filter(k => k !== key) : [...selected, key]
    update()
  }

  input.addEventListener("input", update)
  reset.addEventListener("click", () => {
    input.value = ""
    selected = []
    update()
    input.focus()
  })
  chips.addEventListener("click", e => {
    const button = e.target.closest("button")
    if (!button) return
    if ("more" in button.dataset) {
      allChips = !allChips
      update()
    } else {
      toggle(button.dataset.skill)
      // The chips were rebuilt: give the focus back to the one that was used.
      chips.querySelector(`[data-skill="${button.dataset.skill}"]`)?.focus()
    }
  })
  // Chips of the listed items filter as well. Ctrl/Cmd/Shift-click still opens the documentation of a skill.
  list.addEventListener("click", e => {
    const target = e.target.closest("[data-skill]")
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    toggle(target.dataset.skill)
    root.scrollIntoView({block: "center"})
  })

  update()
}
