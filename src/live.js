// Live sites of the projects, for their enlarged view. They are loaded ahead, out of sight, and kept loaded, so that
// they show at once and are found again as they were left.
import {el} from "./dom.js"

const SETTLE_DELAY = 500 // for what the site still draws once loaded
// No access to the page around: a site can't navigate away from it, and its links open in a new tab at most.
const SANDBOX = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"

const views = new Map() // by address

export function liveView(url, txt) {
  let view = views.get(url)
  if (!view) {
    const title = new URL(url).hostname
    const frame = el("iframe", {title, sandbox: SANDBOX, referrerpolicy: "strict-origin-when-cross-origin"})
    const visual = el("div", {class: "media-view-visual"}, frame)
    const element = el("div", {class: "media-view media-view-live", popover: "manual", inert: ""}, visual,
      el("p", {}, el("span", {}, title), el("a", {href: url, target: "_blank", rel: "noopener"}, txt.openSite + " ↗")))
    view = {element, frame, visual, ready: false}
    // The site is given its size before being shown. Once drawn, it is moved out of the window, where browsers
    // suspend its animations.
    view.loaded = new Promise(resolve => frame.addEventListener("load", () => setTimeout(() => {
      view.ready = true
      element.classList.add("ready")
      resolve()
    }, SETTLE_DELAY), {once: true}))
    frame.src = url
    document.body.append(element)
    views.set(url, view)
  }
  return view
}

// --- loading ahead -----------------------------------------------------------
// One site at a time, once the page itself is loaded, for the projects in view, and only where they can be hovered
// without a costly connection.
const {connection} = navigator
const canPreload = matchMedia("(hover: hover)").matches && !connection?.saveData && !/2g|3g/.test(connection?.effectiveType)
const queue = []
let loading = false
const whenIdle = window.requestIdleCallback || setTimeout

async function next() {
  if (loading || !queue.length) return
  loading = true
  const {loaded} = queue.shift()()
  // A slow site doesn't hold the others for long.
  await Promise.race([loaded, new Promise(resolve => setTimeout(resolve, 6000))])
  loading = false
  next()
}

const pageLoaded = new Promise(resolve => {
  if (document.readyState === "complete") resolve()
  else addEventListener("load", resolve, {once: true})
})

const loaders = new WeakMap()
const observer = new IntersectionObserver(entries => {
  for (const {isIntersecting, target} of entries) {
    if (!isIntersecting) continue
    observer.unobserve(target)
    queue.push(loaders.get(target))
    pageLoaded.then(() => whenIdle(next))
  }
}, {rootMargin: "200px"})

export function preloadWhenSeen(node, load) {
  if (!canPreload) return
  loaders.set(node, load)
  observer.observe(node)
}
