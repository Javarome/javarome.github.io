// Structure of an article, beside it. The current entry follows the scroll in CSS only
// (scroll-target-group and :target-current, see styles.css).
import {el} from "./dom.js"

const MIN_ENTRIES = 3
const wide = matchMedia("(min-width: 1100px)")

const entry = heading => el("li", {}, el("a", {href: "#" + heading.id}, heading.textContent))

export function tableOfContents(post, title) {
  const headings = [...post.querySelectorAll(":scope > h2[id], :scope > h3[id]")]
  if (headings.length < MIN_ENTRIES) return null
  const list = el("ol")
  let section = null
  for (const heading of headings) {
    const item = entry(heading)
    if (heading.localName === "h2" || !section) {
      list.append(item)
      if (heading.localName === "h2") section = item
    } else {
      if (!section.querySelector("ol")) section.append(el("ol"))
      section.lastElementChild.append(item)
    }
  }
  const h1 = post.querySelector("h1").textContent
  // Keeps the size of its first text when it shows the other one.
  const label = el("span", {class: "toc-label"}, el("span", {}, title), el("span", {class: "toc-title"}, h1))
  const toc = el("details", {class: "toc"}, el("summary", {}, label), el("nav", {"aria-label": title}, list))
  // Beside the article when there is room, otherwise a label which stays at the top right
  // and unfolds over the article: while hovered, or when touched, until a section is chosen.
  const fold = () => toc.open = wide.matches
  wide.addEventListener("change", fold)
  fold()
  const close = () => {
    if (!wide.matches) toc.open = false
  }
  document.addEventListener("click", e => {
    if (!toc.contains(e.target) || e.target.closest("a")) close()
  })
  toc.addEventListener("pointerenter", e => {
    if (e.pointerType !== "touch") toc.open = true
  })
  toc.addEventListener("pointerleave", e => {
    if (e.pointerType !== "touch") close()
  })
  // The label leads back to the top of the article. It only folds and unfolds the structure where that takes
  // a click: above the article, without a mouse to hover it.
  toc.firstElementChild.addEventListener("click", e => {
    if (!wide.matches && e.pointerType !== "mouse") return
    e.preventDefault()
    history.replaceState(null, "", location.pathname + location.search)
    scrollTo({top: 0})
  })
  toc.addEventListener("keydown", e => {
    if (e.key !== "Escape" || !toc.open || wide.matches) return
    close()
    toc.firstElementChild.focus()
  })
  // Once the title of the article is scrolled out, under the header, the label takes its place.
  const header = document.querySelector(".site-header").offsetHeight
  new IntersectionObserver(([{isIntersecting}]) => {
    label.classList.toggle("titled", !isIntersecting)
    toc.firstElementChild.title = isIntersecting ? "" : h1
  }, {rootMargin: `-${header}px 0px 0px`}).observe(post.querySelector("h1"))
  return toc
}
