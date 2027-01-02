// Date & duration formatting. Dates are [year, month] or [year, month, day].
export function fmt([y, m], lang) {
  return new Date(y, m - 1, 1).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {year: "numeric", month: "short"})
}

export function range(item, lang, present) {
  return fmt(item.s, lang) + " – " + (item.e ? fmt(item.e, lang) : present)
}

// Inclusive month count: both the start and end months are counted (Nov 2024 – Jan 2025 = 3 months).
function monthsBetween(s, e) {
  const end = e || [new Date().getFullYear(), new Date().getMonth() + 1]
  const months = (end[0] - s[0]) * 12 + (end[1] - s[1]) + 1
  return months < 1 ? 1 : months
}

export function fmtDur(months, lang) {
  const y = Math.floor(months / 12), mo = months % 12
  const fr = lang === "fr"
  const yr = y ? `${y}${fr ? " an" + (y > 1 ? "s" : "") : " yr" + (y > 1 ? "s" : "")}` : ""
  // With whole years, ~6/~9 months are shown as ½/¾ of a year; otherwise (no years, or 3 months) months are kept.
  const frac = y ? {6: "½", 9: "¾"}[mo] : undefined
  if (frac) return `${yr} ${frac}`
  const moStr = mo ? (fr ? `${mo} mois` : `${mo} mo`) : ""
  return [yr, moStr].filter(Boolean).join(" ")
}

export function durStr(s, e, lang) {
  return fmtDur(monthsBetween(s, e), lang)
}

// Calendar coverage (in months) of a set of entries: overlapping periods are counted once
// by merging their [start, end] month intervals, so concurrent roles/projects don't double-count.
export function coveredMonths(items) {
  const now = [new Date().getFullYear(), new Date().getMonth() + 1]
  const idx = ([y, m]) => y * 12 + (m - 1)
  const ranges = items
    .map(it => [idx(it.s), idx(it.e || now)])
    .sort((a, b) => a[0] - b[0])
  let total = 0, start = null, end = null
  for (const [s, e] of ranges) {
    if (end === null) {
      start = s
      end = e
    } else if (s <= end + 1) {
      end = Math.max(end, e)
    } else {
      total += end - start + 1
      start = s
      end = e
    }
  }
  if (end !== null) total += end - start + 1
  return total
}
