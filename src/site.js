// The same build serves two sites, told apart by their hostname:
// - javarome.com: professional résumé (default, also for unknown hosts)
// - javarome.org: personal page (side projects first)
// ?site=pro|personal forces one (e.g. for local development).

export const SITES = {
  pro: {
    host: "javarome.com",
    sections: ["about", "skills", "experience", "projects", "education"],
    links: ["LinkedIn", "GitHub", "Stack Overflow", "Codepen", "Articles", "X", "Email"]
  },
  personal: {
    host: "javarome.org",
    sections: ["about", "projects", "skills", "experience", "education"],
    links: ["GitHub", "Articles", "Codepen", "X", "Stack Overflow", "LinkedIn", "Email"]
  }
}

export function detectSite({hostname, search}) {
  const forced = new URLSearchParams(search).get("site")
  if (Object.hasOwn(SITES, forced ?? "")) return forced
  const {host} = SITES.personal
  return hostname === host || hostname.endsWith("." + host) ? "personal" : "pro"
}

// Reorder the page sections and their nav links (index.html holds the professional order).
export function orderSections(sections) {
  const footer = document.querySelector(".footer")
  const nav = document.querySelector(".nav")
  for (const id of sections) {
    footer.before(document.getElementById(id))
    const link = nav.querySelector(`a[href="#${id}"]`)
    if (link) nav.append(link)
  }
}
