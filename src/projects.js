import {projectCard} from "./cards.js"
import {SIDE} from "./data.js"
import {initEarly} from "./early.js"
import {initFilter} from "./filter.js"
import {videoObserver} from "./media.js"
import {lang, site, txt} from "./shell.js"
import {sortProjects} from "./site.js"
import {expand, succession, tag} from "./skills.js"

const list = document.getElementById("list")

initFilter({
  root: document.getElementById("filter"),
  list,
  placeholder: txt.searchProjects,
  chip: key => tag(key, lang),
  items: sortProjects(SIDE, site.projects).map(project => ({
    item: project,
    text: project[lang].replace(/<[^>]+>/g, " "),
    chips: project.sk.flatMap(succession),
    keys: expand(project.sk)
  })),
  render(projects, selected) {
    videoObserver.disconnect()
    list.replaceChildren(...projects.map(p => projectCard(p, lang, txt, selected)))
  }
})

initEarly(document.getElementById("early-link"))
