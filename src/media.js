import {el} from "./dom.js"

// Videos are silent loops that only load and play while visible, and never start by themselves
// when the visitor prefers reduced motion. Their button pauses or plays them for good.
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
export const videoObserver = new IntersectionObserver(entries => {
  for (const {isIntersecting, target} of entries) {
    if (!isIntersecting) target.pause()
    else if (!target.dataset.paused) target.play().catch(() => {})
  }
}, {threshold: 0.5})

function videoEl(media, lang, txt) {
  const video = el("video", {
    src: `/media/${media.name}.mp4`, poster: `/media/${media.name}.webp`, preload: "none",
    loop: "", playsinline: "", width: 960, height: 600, "aria-label": media[lang]
  })
  video.muted = true
  if (reducedMotion.matches) video.dataset.paused = "true"
  const button = el("button", {class: "media-toggle", type: "button"})
  const update = () => {
    button.classList.toggle("paused", video.paused)
    button.title = video.paused ? txt.play : txt.pause
    button.setAttribute("aria-label", button.title)
  }
  button.addEventListener("click", () => {
    if (video.paused) {
      delete video.dataset.paused
      video.play().catch(() => {})
    } else {
      video.dataset.paused = "true"
      video.pause()
    }
  })
  video.addEventListener("play", update)
  video.addEventListener("pause", update)
  update()
  videoObserver.observe(video)
  return [video, button]
}

export function mediaEl(media, lang, txt) {
  if (!media) return null
  if (media.type === "code") return el("pre", {class: "side-media side-code", tabindex: 0}, el("code", {}, media.code))
  return el("div", {class: "side-media"}, media.type === "video"
    ? videoEl(media, lang, txt)
    : el("img", {src: `/media/${media.name}.webp`, alt: media[lang], loading: "lazy", width: 960, height: 600}))
}
