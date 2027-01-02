// Cards of projects, articles and experiences, as listed on the home page and on their own pages.
import {TOPICS, SUBJECTS} from "./articles.js"
import {fmt, range} from "./dates.js"
import {el} from "./dom.js"
import {mediaEl} from "./media.js"
import {clearBadge, tagEl, tagRow} from "./tags.js"

export function projectCard(project, lang, txt, activeKeys = []) {
  return el("article", {class: "card side-card"},
    mediaEl(project.media, lang, txt),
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

export function articleItem(article, lang, activeKeys = []) {
  const active = key => activeKeys.includes(key)
  return el("li", {class: "article"},
    el("a", {class: "article-title", href: article.url, target: "_blank", rel: "noopener", lang: article.lang || "en"},
      article.title),
    el("time", {class: "article-date", datetime: article.date.map(n => String(n).padStart(2, "0")).join("-")},
      fmt(article.date, lang)),
    el("p", {class: "article-summary"}, article[lang]),
    el("div", {class: "tags"},
      [article.topic, ...article.tags].map(key => subjectChip(key, lang, active(key))),
      article.sk.map(key => tagEl(key, {lang, active: active(key)})))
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
