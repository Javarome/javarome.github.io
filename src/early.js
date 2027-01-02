// "Early computer history": a retro CRT terminal overlay, closed by clicking anywhere or pressing Esc.
import {txt} from "./shell.js"

const html = `<div class="early-overlay" id="early">
  <div aria-hidden="true" class="early-scan"></div>
  <div class="early-inner">
    <h1 class="early-title">Jérôme Beau${txt.earlyTitle}</h1>
    <ul class="early-list">
      <li><a href="https://en.wikipedia.org/wiki/Thomson_TO7" rel="noopener" target="_blank">TO7</a>: <a
          href="https://en.wikipedia.org/wiki/Microsoft_Basic_1.0" rel="noopener" target="_blank">BASIC 1.0</a> (1983)
      </li>
      <li><a href="https://en.wikipedia.org/wiki/Amstrad_CPC" rel="noopener" target="_blank">Amstrad CPC</a> 464: <a
          href="https://en.wikipedia.org/wiki/Locomotive_BASIC" rel="noopener" target="_blank">Locomotive BASIC</a>
      </li>
      <li><a href="https://en.wikipedia.org/wiki/PC1512" rel="noopener" target="_blank">PC-1512</a> &amp; other PC
        clones: <a href="https://en.wikipedia.org/wiki/GW-BASIC" rel="noopener" target="_blank">GW-BASIC</a>/<a
            href="https://en.wikipedia.org/wiki/IBM_BASIC#IBM_Advanced_BASIC" rel="noopener"
            target="_blank">BASICA</a>, <a href="https://en.wikipedia.org/wiki/Turbo_Pascal" rel="noopener"
            target="_blank">Turbo/Borland Pascal</a>, <a href="https://en.wikipedia.org/wiki/Delphi_(software)"
            rel="noopener" target="_blank">Delphi</a>, Java</li>
      <li>MacBook: Java, JavaScript &amp; TypeScript (AngularJS/Angular, NodeJS), Python, Swift<span aria-hidden="true"
          class="cursor"></span></li>
    </ul>
    <p class="early-exit" role="button" tabindex="0">&gt; ${txt.earlyExit}</p>
  </div>
</div>`

export function initEarly(link) {
  const close = () => {
    document.getElementById("early")?.remove()
    link.focus()
  }
  link.addEventListener("click", () => {
    document.body.insertAdjacentHTML("beforeend", html)
    // Following a link of the panel doesn't close it.
    document.getElementById("early").addEventListener("click", e => {
      if (!e.target.closest("a")) close()
    })
  })
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && document.getElementById("early")) close()
  })
}
