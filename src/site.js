// The same build serves two sites, told apart by their hostname:
// - javarome.com: professional résumé (default, also for unknown hosts)
// - javarome.org: personal page (side projects first)
// nav: pages of the site, also previewed in that order on the home page.
// ?site=pro|personal forces one (e.g. for local development).

export const SITES = {
  pro: {
    host: "javarome.com",
    nav: ["cv", "projects", "articles"],
    medium: "https://medium.com/@javarome",
    links: ["LinkedIn", "GitHub", "Stack Overflow", "Codepen", "X", "Email"],
    projects: ["caniuseonmyproject.com", "thesteps.to", "s4j", "ssg-api", "time", "testscript", "Cosmochrony", "UFO@home", "RR0"]
  },
  personal: {
    host: "javarome.org",
    nav: ["projects", "articles", "cv"],
    medium: "https://rr0.medium.com",
    links: ["GitHub", "Codepen", "X", "Stack Overflow", "LinkedIn", "Email"],
    projects: ["UFO@home", "Cosmochrony", "RR0", "thesteps.to", "uDb", "caniuseonmyproject.com", "ssg-api", "time"]
  }
}

export function detectSite({hostname, search}) {
  const forced = new URLSearchParams(search).get("site")
  if (Object.hasOwn(SITES, forced ?? "")) return forced
  const {host} = SITES.personal
  return hostname === host || hostname.endsWith("." + host) ? "personal" : "pro"
}

// The projects listed by the site first, in that order, whether finished or not. Then the other ongoing ones,
// then the other finished ones, most recently ended first.
export function sortProjects(projects, order) {
  const rank = p => order.includes(p.id) ? order.indexOf(p.id) : order.length
  return projects.toSorted((a, b) => {
    if (rank(a) !== rank(b)) return rank(a) - rank(b)
    if (!a.e !== !b.e) return a.e ? 1 : -1
    return a.e ? b.e[0] - a.e[0] || b.e[1] - a.e[1] : 0
  })
}
