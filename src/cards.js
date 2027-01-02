// Cards of projects, articles and experiences, as listed on the home page and on their own pages.
import {TOPICS, SUBJECTS} from "./articles.js"
import {fmt, range} from "./dates.js"
import {el} from "./dom.js"
import {mediaEl} from "./media.js"
import {pageUrl} from "./shell.js"
import {clearBadge, tagEl, tagRow} from "./tags.js"

export function projectCard(project, lang, txt, activeKeys = []) {
  return el("article", {class: "card side-card"},
    mediaEl(project.media, project[lang].match(/href="([^"]+)"/)?.[1], lang, txt),
    el("div", {class: "side-desc", html: project[lang]}),
    el("span", {class: "side-dates"}, range(project, lang, txt.present)),
    tagRow(project.sk, {lang, activeKeys})
  )
}

// Topic and subject chips look like skill tags but have no documentation to link to.
function subjectChip(key, lang, active) {
  return el("button", {
    class: "tag cat-other" + (active ? " tag-active" : ""), type: "button", "data-skill": key
  }, (TOPICS[key] || SUBJECTS[key])[lang], active && clearBadge(lang))
}

export function articleChips(article, lang, activeKeys = []) {
  const active = key => activeKeys.includes(key)
  return [
    ...[article.topic, ...article.tags].map(key => subjectChip(key, lang, active(key))),
    ...article.sk.map(key => tagEl(key, {lang, active: active(key)}))
  ]
}

// Link to an article, hosted here or elsewhere.
export function articleLink(article, attributes) {
  const local = article.url.startsWith("/")
  return el("a", {
    ...attributes, lang: article.lang || "en",
    href: local ? pageUrl(article.url) : article.url,
    target: local ? null : "_blank", rel: local ? null : "noopener"
  }, article.title)
}

export function articleItem(article, lang, activeKeys) {
  return el("li", {class: "article"},
    articleLink(article, {class: "article-title"}),
    el("time", {class: "article-date", datetime: article.date.map(n => String(n).padStart(2, "0")).join("-")},
      fmt(article.date, lang)),
    el("p", {class: "article-summary"}, article[lang]),
    el("div", {class: "tags"}, articleChips(article, lang, activeKeys))
  )
}

export function workItem(work, lang, txt) {
  return el("li", {class: "article"},
    el("a", {class: "article-title", href: work.url, target: "_blank", rel: "noopener"}, work.org),
    el("span", {class: "article-date"}, range(work, lang, txt.present)),
    el("p", {class: "article-summary"}, el("strong", {}, lang === "fr" ? work.tFr : work.tEn), " — ",
      lang === "fr" ? work.descFr : work.descEn)
  )
}
