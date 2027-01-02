import {el} from "./dom.js"
import {liveView, preloadWhenSeen} from "./live.js"

// --- thumbnails --------------------------------------------------------------
// A thumbnail leads to its project. Videos are silent loops that only load and play while visible,
// and never start by themselves when the visitor prefers reduced motion.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
const play = video => video.play().catch(() => {})

export const videoObserver = new IntersectionObserver(entries => {
  for (const {isIntersecting, target} of entries) {
    if (isIntersecting) play(target)
    else target.pause()
  }
}, {threshold: 0.5})

const SIZE = {width: 1280, height: 800}

function visual(media, lang) {
  if (media.type === "image") return el("img", {src: `/media/${media.name}.webp`, alt: media[lang], loading: "lazy", ...SIZE})
  const video = el("video", {
    src: `/media/${media.name}.mp4`, poster: `/media/${media.name}.webp`, preload: "none",
    loop: "", playsinline: "", "aria-label": media[lang], ...SIZE
  })
  video.muted = true
  return video
}

export function mediaEl(media, url, lang, txt) {
  if (!media) return null
  // The title of the project is the same link, so this one isn't another keyboard stop.
  const link = content => el("a", {class: "side-media", href: url, tabindex: -1}, content)
  if (media.type === "code") return link(el("pre", {class: "side-code"}, el("code", {}, media.code)))
  const thumbnail = visual(media, lang)
  if (media.type === "video" && !reducedMotion.matches) videoObserver.observe(thumbnail)
  const node = link(thumbnail)
  enlargeOnHover(node, media, url, lang, txt)
  return node
}

// --- enlarged view -----------------------------------------------------------
const HOVER_DELAY = 2000
const MARGIN = 12

function enlargeOnHover(node, media, url, lang, txt) {
  let timer
  const cancel = () => clearTimeout(timer)
  const live = media.live && (() => liveView(media.live, txt))
  if (live) preloadWhenSeen(node, live)
  node.addEventListener("pointerenter", e => {
    cancel()
    if (e.pointerType === "touch" || node === dismissed) return
    live?.()
    timer = setTimeout(() => enlarge(node, media, url, lang, txt), HOVER_DELAY)
  })
  node.addEventListener("pointerleave", cancel)
  node.addEventListener("click", cancel)
}

const inside = (e, node) => {
  const {left, right, top, bottom} = node.getBoundingClientRect()
  return e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom
}

// A thumbnail whose view was closed with Esc doesn't open again until the pointer has left it.
let dismissed = null

function dismiss(node) {
  dismissed = node
  const listeners = new AbortController()
  document.addEventListener("pointermove", e => {
    if (inside(e, node)) return
    dismissed = null
    listeners.abort()
  }, {signal: listeners.signal, passive: true})
}

// Makes an element seem to grow, or shrink, into another one which replaces it.
const TRANSITION_NAME = "media-view" // see styles.css
let transition = null

function morph(from, to, update) {
  if (!document.startViewTransition || reducedMotion.matches) return update()
  from.style.viewTransitionName = TRANSITION_NAME
  const current = transition = document.startViewTransition(() => {
    from.style.viewTransitionName = ""
    update()
    to.style.viewTransitionName = TRANSITION_NAME
  })
  current.ready.catch(() => {}) // skipped by the next one
  current.finished.finally(() => {
    if (transition === current) to.style.viewTransitionName = ""
  })
}

// Reaching the end of a site must not scroll the page behind it.
function lockScroll(locked) {
  const {style, clientWidth} = document.documentElement
  style.paddingRight = locked ? innerWidth - clientWidth + "px" : ""
  style.overflow = locked ? "hidden" : ""
}

// Shown over the thumbnail until the pointer leaves both, the page scrolls or Esc is pressed. It holds the site itself
// when the project has one, covered by its picture until it is ready.
function enlarge(node, media, url, lang, txt) {
  if (!node.isConnected) return
  const live = media.live && liveView(media.live, txt)
  const covered = !live?.ready
  const large = covered && visual(media, lang)
  const isVideo = covered && media.type === "video"
  const view = live ? live.element : el("div", {class: "media-view", popover: "manual"},
    el("div", {class: "media-view-visual"}, el("a", {href: url}, large)),
    el("p", {}, media[lang]))
  morph(node, view, () => open(node, view, {live, large, isVideo}))
}

function open(node, view, {live, large, isVideo}) {
  const thumbnail = node.firstElementChild
  if (live) {
    if (large) {
      large.classList.add("media-cover")
      live.visual.append(large)
      live.loaded.then(() => {
        large.classList.add("gone")
        setTimeout(() => large.remove(), 300)
      })
    }
    view.inert = false
    lockScroll(true)
  } else document.body.append(view)
  view.showPopover()

  // Centred on the thumbnail, but entirely in the window.
  const from = node.getBoundingClientRect()
  const place = (start, length, size, available) =>
    Math.max(MARGIN, Math.min(start + (length - size) / 2, available - size - MARGIN)) + "px"
  view.style.left = place(from.left, from.width, view.offsetWidth, document.documentElement.clientWidth)
  view.style.top = place(from.top, from.height, view.offsetHeight, innerHeight)

  // The enlarged video carries on from where the thumbnail was.
  const wasPlaying = isVideo && !thumbnail.paused
  if (isVideo) {
    large.currentTime = thumbnail.currentTime
    thumbnail.pause()
    if (!reducedMotion.matches) play(large)
  }

  const listeners = new AbortController()
  const hide = () => {
    if (isVideo) {
      thumbnail.currentTime = large.currentTime
      large.pause()
      if (wasPlaying) play(thumbnail)
    }
    if (!live) return view.remove()
    // Otherwise the hidden site would keep getting the keys.
    if (document.activeElement === live.frame) live.frame.blur()
    view.hidePopover()
    view.inert = true
    large && large.remove()
    lockScroll(false)
  }
  const close = () => {
    listeners.abort()
    morph(view, node, hide)
  }
  const on = (target, type, listener) => target.addEventListener(type, listener, {signal: listeners.signal, passive: true})
  on(document, "pointermove", e => {
    if (!inside(e, view) && !inside(e, node)) close()
  })
  on(document.documentElement, "pointerleave", close)
  on(document, "keydown", e => {
    if (e.key !== "Escape") return
    dismiss(node)
    close()
  })
  on(window, "scroll", close)
  on(window, "pagehide", () => {
    listeners.abort()
    hide()
  })
}
