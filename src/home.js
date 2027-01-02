// Home page: a short introduction to the pages of the site, in the order of its navigation.
import {articlesOf} from "./articles.js"
import {articleItem, projectCard, workItem} from "./cards.js"
import {SIDE, WORK} from "./data.js"
import {el} from "./dom.js"
import {lang, pageUrl, site, siteName, txt} from "./shell.js"
import {sortProjects} from "./site.js"

// Addresses of the former single page (/?skill=…#section) lead to the page that took the content over.
const section = location.hash.slice(1)
const skill = new URLSearchParams(location.search).get("skill")
if (section === "projects" || section === "articles") location.replace(pageUrl(`/${section}/`))
else if (skill || ["skills", "experience", "education"].includes(section)) {
  location.replace(pageUrl("/cv/", skill ? {skill} : {}) + location.hash)
}

const COUNT = 3

function preview(name, title, content, all) {
  const href = pageUrl(`/${name}/`)
  const node = el("section", {class: "preview"},
    el("div", {class: "section-head bare"}, el("h2", {}, title), el("a", {class: "see-all", href}, all + " →")),
    content)
  // A chip opens the page of the list, filtered.
  node.addEventListener("click", e => {
    const target = e.target.closest("[data-skill]")
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    location.href = pageUrl(`/${name}/`, {tags: target.dataset.skill})
  })
  return node
}

const list = items => el("div", {class: "card article-card"}, el("ul", {class: "article-list"}, items))

const PREVIEWS = {
  cv: () => preview("cv", txt.work, list(WORK.slice(0, COUNT).map(w => workItem(w, lang, txt))), txt.allCv),
  projects: () => preview("projects", txt.projects, [
    el("p", {class: "section-intro"}, txt.projectsIntro),
    el("div", {class: "side-grid"},
      sortProjects(SIDE, site.projects).slice(0, COUNT).map(p => projectCard(p, lang, txt)))
  ], txt.allProjects.replace("{n}", SIDE.length)),
  articles: () => {
    const articles = articlesOf(siteName)
    return preview("articles", txt.articles, list(articles.slice(0, COUNT).map(a => articleItem(a, lang))),
      txt.allArticles.replace("{n}", articles.length))
  }
}

document.getElementById("home").append(...site.nav.map(name => PREVIEWS[name]()))
