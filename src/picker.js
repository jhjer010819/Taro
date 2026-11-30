import "./styles.css"
import { track } from "./track.js"

const root = document.querySelector("[data-picker]")
const bar = document.querySelector("[data-suggest]")
const items = [...document.querySelectorAll("[data-locale]")]

function matchLocale(code) {
  const lower = String(code || "").toLowerCase()
  const base = lower.split("-")[0]
  return items.find((item) => item.dataset.locale === lower) || items.find((item) => item.dataset.locale === base)
}

let match = null
const languages = navigator.languages?.length ? navigator.languages : [navigator.language]
for (const code of languages) {
  match = matchLocale(code)
  if (match) break
}

if (match && bar) {
  const text = bar.querySelector("[data-suggest-text]")
  const link = bar.querySelector("[data-suggest-link]")
  if (text) text.textContent = match.dataset.suggest || ""
  if (link) {
    link.href = match.getAttribute("href") || link.href
    link.textContent = match.dataset.suggestGo || match.textContent.trim()
    link.lang = match.lang || ""
  }
  bar.hidden = false
  match.classList.add("is-suggested")
}

for (const item of items) {
  item.addEventListener("click", () => {
    track("lang_switch", { to: item.dataset.locale, from: "picker" })
  })
}

root?.querySelector("[data-suggest-link]")?.addEventListener("click", (event) => {
  const link = event.currentTarget
  const item = items.find((candidate) => candidate.getAttribute("href") === link.getAttribute("href"))
  if (item) track("lang_switch", { to: item.dataset.locale, from: "suggest" })
})
