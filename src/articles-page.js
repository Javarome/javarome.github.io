import {articlesOf, SUBJECTS, TOPICS} from "./articles.js"
import {articleItem} from "./cards.js"
import {initFilter} from "./filter.js"
import {lang, site, siteName, txt} from "./shell.js"
import {expand, tag} from "./skills.js"

const list = document.getElementById("list")
document.getElementById("medium-link").href = site.medium

initFilter({
  root: document.getElementById("filter"),
  list,
  placeholder: txt.searchArticles,
  chip: key => TOPICS[key] || SUBJECTS[key] ? {name: (TOPICS[key] || SUBJECTS[key])[lang], cat: "other"} : tag(key, lang),
  items: articlesOf(siteName).map(article => {
    const subjects = [article.topic, ...article.tags]
    return {
      item: article,
      text: `${article.title} ${article[lang]}`,
      chips: [...subjects, ...article.sk],
      keys: [...subjects, ...expand(article.sk)]
    }
  }),
  render(articles, selected) {
    list.parentElement.hidden = !articles.length
    list.replaceChildren(...articles.map(a => articleItem(a, lang, selected)))
  }
})
