// Code excerpts of an article, shown by read-only CodeMirror editors. Each one replaces a
// <pre><code class="language-…">, which stays readable without script.
import {html} from "@codemirror/lang-html"
import {javascript} from "@codemirror/lang-javascript"
import {json} from "@codemirror/lang-json"
import {sass} from "@codemirror/lang-sass"
import {HighlightStyle, StreamLanguage, syntaxHighlighting} from "@codemirror/language"
import {pascal} from "@codemirror/legacy-modes/mode/pascal"
import {shell} from "@codemirror/legacy-modes/mode/shell"
import {EditorState} from "@codemirror/state"
import {Decoration, EditorView, lineNumbers} from "@codemirror/view"
import {tags} from "@lezer/highlight"
import {el} from "./dom.js"

const LANGUAGES = {
  ts: javascript({typescript: true}),
  html: html(),
  json: json(),
  scss: sass(),
  sh: StreamLanguage.define(shell),
  pascal: StreamLanguage.define(pascal)
}
const NUMBERED_FROM = 5 // lines

const theme = EditorView.theme({
  "&": {color: "#e4e6ef", backgroundColor: "#1b1d27"},
  "&.cm-focused": {outline: "2px solid var(--accent)", outlineOffset: "2px"},
  ".cm-scroller": {fontFamily: "ui-monospace, Menlo, Consolas, monospace", lineHeight: "1.55"},
  ".cm-content": {padding: "1.1rem 0"},
  ".cm-line": {padding: "0 1.3rem"},
  ".cm-gutters": {color: "#8087a0", backgroundColor: "#1b1d27", border: "0"},
  ".cm-gutters + .cm-content .cm-line": {paddingLeft: "0.6rem"},
  ".cm-lineNumbers .cm-gutterElement": {minWidth: "2.6rem"}
}, {dark: true})

const colors = HighlightStyle.define([
  {tag: [tags.comment, tags.meta], color: "#8f96ab"},
  {tag: [tags.keyword, tags.modifier, tags.operatorKeyword, tags.bool, tags.null, tags.tagName, tags.self], color: "#c4a5ff"},
  {tag: [tags.string, tags.special(tags.string), tags.regexp], color: "#a5d6a0"},
  {tag: [tags.number, tags.unit, tags.color, tags.attributeName, tags.className, tags.labelName, tags.constant(tags.className)], color: "#f2b77c"},
  {tag: [tags.typeName, tags.standard(tags.variableName), tags.function(tags.variableName), tags.function(tags.propertyName),
      tags.definition(tags.propertyName)], color: "#85bdff"}
])

// Emphasis set by the author inside the code.
function emphasis(code) {
  const marks = []
  for (const node of code.querySelectorAll("strong, em")) {
    const before = document.createRange()
    before.setStart(code, 0)
    before.setEndBefore(node)
    const from = before.toString().length
    if (node.textContent) marks.push(Decoration.mark({tagName: node.localName}).range(from, from + node.textContent.length))
  }
  return EditorView.decorations.of(Decoration.set(marks, true))
}

// Copies an excerpt, and tells whether it worked for a moment. The button holds all its labels, only one of them
// being visible, so that its size never changes.
function copyButton(text, txt) {
  const button = el("button", {class: "code-copy", type: "button", "data-state": "copy"},
    el("span", {class: "code-copy-labels", "aria-live": "polite"},
      ...["copy", "copied", "failed"].map(state => el("span", {"data-label": state}, txt[state]))))
  let reset
  button.addEventListener("click", async () => {
    clearTimeout(reset)
    button.dataset.state = await navigator.clipboard.writeText(text).then(() => "copied", () => "failed")
    clearTimeout(reset)
    reset = setTimeout(() => button.dataset.state = "copy", 2000)
  })
  return button
}

export function showCode(pre, txt) {
  const code = pre.querySelector("code")
  const doc = code.textContent
  const language = LANGUAGES[code.className.replace("language-", "")]
  const view = new EditorView({
    doc,
    extensions: [
      EditorState.readOnly.of(true),
      EditorView.editable.of(false),
      // Still reachable with the keyboard, to scroll and to copy.
      EditorView.contentAttributes.of({tabindex: "0", "aria-label": txt.code}),
      theme,
      syntaxHighlighting(colors),
      emphasis(code),
      doc.split("\n").length >= NUMBERED_FROM ? lineNumbers() : [],
      language || []
    ]
  })
  pre.replaceWith(el("div", {class: "code"}, view.dom, copyButton(doc, txt)))
}
