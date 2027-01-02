// Page of an article (articles/<slug>/index.html): adds its chips, its structure, its code editors, its neighbours
// and a link to its original.
import {articlesOf} from "./articles.js"
import {articleChips, articleLink} from "./cards.js"
import {el} from "./dom.js"
import {chipsOpen, lang, siteName, txt} from "./shell.js"
import {tableOfContents} from "./toc.js"

const articles = articlesOf(siteName)
const isCurrent = a => location.pathname.startsWith(a.url)
// An article which isn't listed by this site can still be read there.
const article = articles.find(isCurrent) || articlesOf("pro").find(isCurrent)
const index = articles.indexOf(article)

const chips = document.getElementById("post-tags")
chips.append(...articleChips(article, lang))
chipsOpen(chips, "/articles/")

if (article.medium) {
  document.querySelector(".post-meta").append(el("span", {class: "post-medium"}, " · ",
    el("a", {href: article.medium, target: "_blank", rel: "noopener"}, txt.onMedium)))
}

const neighbour = (label, a) => a && el("p", {}, el("span", {}, label), articleLink(a))
const post = document.querySelector(".post")
post.after(el("nav", {class: "post-nav", "aria-label": txt.articles},
  article.medium && el("p", {}, el("a", {href: article.medium, target: "_blank", rel: "noopener"}, txt.comment)),
  index >= 0 && neighbour(txt.newer, articles[index - 1]),
  index >= 0 && neighbour(txt.older, articles[index + 1])
))

// Back to the list, as it was searched when it led here.
const from = document.referrer && new URL(document.referrer)
const list = from && from.origin === location.origin && from.pathname === "/articles/" ? from.pathname + from.search : "/articles/"
const back = el("a", {class: "post-back", href: list, title: txt.back}, "← " + txt.articles)
post.before(back)

const toc = tableOfContents(post, txt.toc)
if (toc) {
  const layout = el("div", {class: "post-layout"})
  post.replaceWith(layout)
  layout.append(back, toc, post)
  post.parentElement.parentElement.classList.add("wrap-wide")
}

// Link to each section, shown when hovering its title. Added after the structure, which reads the titles.
for (const heading of post.querySelectorAll(":scope > :is(h2, h3)[id]")) {
  heading.append(el("a", {class: "anchor", href: "#" + heading.id, title: txt.anchor, "aria-label": txt.anchor}, "#"))
}

const excerpts = post.querySelectorAll("pre")
if (excerpts.length) {
  const {showCode} = await import("./code.js")
  for (const pre of excerpts) showCode(pre, txt)
}
// Everything above may have moved the section asked for.
if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior: "instant"})
