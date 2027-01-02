// Tiny DOM helpers.
export function el(t, attrs = {}, ...kids) {
  const n = document.createElement(t)
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue
    if (k === "class") n.className = v
    else if (k === "html") n.innerHTML = v
    else if (k === "style" && typeof v === "object") Object.assign(n.style, v)
    else n.setAttribute(k, v)
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue
    n.append(kid.nodeType ? kid : document.createTextNode(kid))
  }
  return n
}

export const clear = node => {
  while (node.firstChild) node.removeChild(node.firstChild)
}
