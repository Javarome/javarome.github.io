import {el} from "./dom.js"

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
const HOVER_DELAY = 1000
const MARGIN = 12

function enlargeOnHover(node, media, url, lang, txt) {
  let timer
  const cancel = () => clearTimeout(timer)
  node.addEventListener("pointerenter", e => {
    cancel()
    if (e.pointerType !== "touch") timer = setTimeout(() => enlarge(node, media, url, lang, txt), HOVER_DELAY)
  })
  node.addEventListener("pointerleave", cancel)
  node.addEventListener("click", cancel)
}

function toggleButton(video, txt) {
  const button = el("button", {class: "media-toggle", type: "button"})
  const update = () => {
    button.classList.toggle("paused", video.paused)
    button.title = video.paused ? txt.play : txt.pause
    button.setAttribute("aria-label", button.title)
  }
  button.addEventListener("click", () => video.paused ? play(video) : video.pause())
  video.addEventListener("play", update)
  video.addEventListener("pause", update)
  update()
  return button
}

// Shown over the thumbnail until the pointer leaves both, the page scrolls or Esc is pressed.
function enlarge(node, media, url, lang, txt) {
  if (!node.isConnected) return
  const thumbnail = node.firstElementChild
  const large = visual(media, lang)
  const isVideo = media.type === "video"
  const view = el("div", {class: "media-view", popover: "manual"},
    el("div", {class: "media-view-visual"}, el("a", {href: url}, large), isVideo && toggleButton(large, txt)),
    el("p", {}, media[lang]))
  document.body.append(view)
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
  const close = () => {
    listeners.abort()
    if (isVideo) {
      thumbnail.currentTime = large.currentTime
      large.pause()
      if (wasPlaying) play(thumbnail)
    }
    view.remove()
  }
  const inside = (e, {left, right, top, bottom}) =>
    e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom
  const on = (target, type, listener) => target.addEventListener(type, listener, {signal: listeners.signal, passive: true})
  on(document, "pointermove", e => {
    if (!inside(e, view.getBoundingClientRect()) && !inside(e, node.getBoundingClientRect())) close()
  })
  on(document.documentElement, "pointerleave", close)
  on(document, "keydown", e => e.key === "Escape" && close())
  on(window, "scroll", close)
  on(window, "pagehide", close)
}
